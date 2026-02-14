/**
 * Botón Mensaje Moodle - Content Script
 * Inyecta botones "Mensaje" en el dashboard de cursos de Moodle
 * Estrategia: detección robusta + caché local + fallbacks
 */

const DEBUG = false; // Producción
const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 días
const FETCH_TIMEOUT_MS = 8000;

// ====================================
// 1. UTILIDADES
// ====================================

function log(...args) {
  if (DEBUG) console.log('[MM]', ...args);
}

function sanitizeHTML(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `mm-toast mm-toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('mm-toast-show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('mm-toast-show');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ====================================
// 2. CACHÉ (chrome.storage.local)
// ====================================

async function loadCache(courseId) {
  try {
    const key = `mm_teachers_${courseId}`;
    const result = await chrome.storage.local.get(key);
    if (!result[key]) return null;

    const cached = result[key];
    const age = Date.now() - cached.cachedAt;

    if (age > CACHE_TTL_MS) {
      await chrome.storage.local.remove(key);
      return null;
    }

    log('Caché válida para curso', courseId, cached.teachers);
    return cached.teachers;
  } catch (err) {
    log('Error leyendo caché:', err);
    return null;
  }
}

async function saveCache(courseId, teachers) {
  try {
    const key = `mm_teachers_${courseId}`;
    await chrome.storage.local.set({
      [key]: {
        teachers,
        cachedAt: Date.now(),
      },
    });
    log('Docentes guardados en caché para curso', courseId);
  } catch (err) {
    log('Error guardando caché:', err);
  }
}

// ====================================
// 3. RESOLUCIÓN DE DOCENTES
// ====================================

/**
 * Intenta extraer courseId de un elemento tarjeta de curso
 */
function extractCourseId(card) {
  // Buscar enlaces con pattern /course/view.php?id=XXX
  const links = card.querySelectorAll('a[href*="/course/view.php?id="]');
  for (const link of links) {
    const match = link.href.match(/[?&]id=(\d+)/);
    if (match) return match[1];
  }

  // Fallback: data attributes
  if (card.dataset.courseId) return card.dataset.courseId;

  return null;
}

/**
 * Extrae nombre del curso para contexto
 */
function extractCourseName(card) {
  const heading = card.querySelector(
    '[class*="coursename"], h3, h4, .course-title',
  );
  return heading ? heading.textContent.trim() : 'este curso';
}

/**
 * CAPA 1: Intentar extraer docentes desde el DOM de la tarjeta
 */
function extractTeachersFromCard(card) {
  // Algunos temas Moodle muestran docentes directamente
  const teacherElements = card.querySelectorAll(
    '[class*="teacher"], [data-role*="teacher"]',
  );
  const teachers = [];

  teacherElements.forEach((el) => {
    const link = el.querySelector('a[href*="/user/view.php"]');
    if (link) {
      const match = link.href.match(/[?&]id=(\d+)/);
      if (match) {
        teachers.push({
          userId: match[1],
          name: link.textContent.trim(),
        });
      }
    }
  });

  return teachers.length > 0 ? teachers : null;
}

/**
 * CAPA 2: Fetch a página de participantes y parsear HTML
 */
async function fetchTeachersFromParticipants(courseId) {
  try {
    const url = `https://educacionadistancia.juntadeandalucia.es/user/index.php?id=${courseId}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    const response = await fetch(url, {
      credentials: 'include',
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      log('Participantes no accesible:', response.status);
      return null;
    }

    const html = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // Buscar usuarios con rol docente
    // Patrones típicos: "Teacher", "Editing teacher", "Profesor", "Profesora", "Docente"
    const rolePatterns = /teacher|profesor|profesora|docente|tutor|tutora/i;
    const teachers = [];

    // Estrategia: buscar elementos que contengan roles
    const userRows = doc.querySelectorAll(
      '[data-userid], .user, .participant, tr',
    );

    userRows.forEach((row) => {
      const roleText = row.textContent;
      if (!rolePatterns.test(roleText)) return;

      // Buscar link de perfil
      const profileLink = row.querySelector('a[href*="/user/view.php"]');
      if (!profileLink) return;

      const match = profileLink.href.match(/[?&]id=(\d+)/);
      if (match) {
        const userId = match[1];
        // Evitar duplicados
        if (!teachers.find((t) => t.userId === userId)) {
          teachers.push({
            userId,
            name: profileLink.textContent.trim() || `Docente #${userId}`,
          });
        }
      }
    });

    log('Docentes encontrados (fetch):', teachers);
    return teachers.length > 0 ? teachers : null;
  } catch (err) {
    if (err.name === 'AbortError') {
      log('Timeout al cargar participantes');
    } else {
      log('Error al cargar participantes:', err);
    }
    return null;
  }
}

/**
 * Resolver docentes con estrategia por capas + caché
 */
async function resolveTeachers(courseId, card) {
  // Revisar caché
  const cached = await loadCache(courseId);
  if (cached) return cached;

  // Capa 1: DOM directo
  const fromCard = extractTeachersFromCard(card);
  if (fromCard) {
    await saveCache(courseId, fromCard);
    return fromCard;
  }

  // Capa 2: Fetch participantes
  const fromFetch = await fetchTeachersFromParticipants(courseId);
  if (fromFetch) {
    await saveCache(courseId, fromFetch);
    return fromFetch;
  }

  // Capa 3: No se pudieron resolver
  return null;
}

// ====================================
// 4. APERTURA DE MENSAJERÍA
// ====================================

/**
 * Detecta la URL base de mensajería desde el DOM del sitio
 */
function detectMessageBaseUrl() {
  // Estrategia 1: Buscar enlace global de mensajes en la barra de navegación
  const messageSelectors = [
    'a[href*="/message/index.php"]',
    'a[href*="/message/"]',
    'a[data-key="messages"]',
    'a[data-key="messageDrawerToggle"]',
    '[data-region="popover-region-toggle"][data-type="messages"]',
    'a.nav-link[href*="message"]',
  ];

  for (const selector of messageSelectors) {
    const messageLink = document.querySelector(selector);
    if (messageLink && messageLink.href) {
      log('Enlace de mensajes encontrado:', messageLink.href);
      // Extraer solo el dominio base (sin /message/)
      const baseMatch = messageLink.href.match(/(https:\/\/[^/]+)/);
      if (baseMatch) {
        const baseUrl = baseMatch[1];
        log('Base URL detectada:', baseUrl);
        return baseUrl;
      }
    }
  }

  // Fallback: usar el origen actual
  const baseUrl = window.location.origin;
  log('Usando base URL del origen:', baseUrl);
  return baseUrl;
}

/**
 * Abre la bandeja de entrada del curso usando local_mail plugin
 * Este Moodle usa el plugin local_mail en lugar del sistema estándar de mensajería
 * URL: /formacionprofesional/local/mail/view.php?t=inbox&c=COURSE_ID
 */
function openCourseInbox(courseId) {
  const baseUrl = window.location.origin;
  const url = `${baseUrl}/formacionprofesional/local/mail/view.php?t=inbox&c=${courseId}`;

  log('Abriendo bandeja de entrada del curso:', courseId);
  log('URL generada:', url);

  window.open(url, '_blank');
}

/**
 * Fallback: abrir mensajería general o participantes
 */
function openFallback(courseId, courseName) {
  const baseUrl = detectMessageBaseUrl();
  const fallbackUrl = `https://educacionadistancia.juntadeandalucia.es/user/index.php?id=${courseId}`;

  showToast(
    `No se detectaron docentes en "${courseName}". Abriendo participantes...`,
    'warning',
  );
  window.open(fallbackUrl, '_blank');
}

// ====================================
// 5. SELECTOR DE DOCENTES (MODAL)
// ====================================

function showTeacherPicker(teachers, courseName, onSelect) {
  // Crear overlay
  const overlay = document.createElement('div');
  overlay.className = 'mm-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'mm-picker-title');

  const dialog = document.createElement('div');
  dialog.className = 'mm-picker';

  const title = document.createElement('h3');
  title.id = 'mm-picker-title';
  title.textContent = `Selecciona docente de "${courseName}"`;

  const list = document.createElement('div');
  list.className = 'mm-picker-list';

  teachers.forEach((teacher, idx) => {
    const btn = document.createElement('button');
    btn.className = 'mm-picker-item';
    btn.textContent = teacher.name;
    btn.onclick = () => {
      onSelect(teacher);
      overlay.remove();
    };
    if (idx === 0) btn.focus();
    list.appendChild(btn);
  });

  const closeBtn = document.createElement('button');
  closeBtn.className = 'mm-picker-close';
  closeBtn.textContent = '✕';
  closeBtn.setAttribute('aria-label', 'Cerrar');
  closeBtn.onclick = () => overlay.remove();

  dialog.appendChild(closeBtn);
  dialog.appendChild(title);
  dialog.appendChild(list);
  overlay.appendChild(dialog);
  document.body.appendChild(overlay);

  // Cerrar con Escape
  const escapeHandler = (e) => {
    if (e.key === 'Escape') {
      overlay.remove();
      document.removeEventListener('keydown', escapeHandler);
    }
  };
  document.addEventListener('keydown', escapeHandler);

  // Focus trap básico
  setTimeout(() => {
    const firstBtn = list.querySelector('button');
    if (firstBtn) firstBtn.focus();
  }, 50);
}

// ====================================
// 6. INYECCIÓN DEL BOTÓN
// ====================================

function injectButton(card, courseId, courseName) {
  // Idempotencia: no duplicar
  if (card.dataset.mmInjected === '1') return;
  card.dataset.mmInjected = '1';

  const btn = document.createElement('button');
  btn.className = 'mm-msg-btn';
  btn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 64 64" fill="none" class="mm-btn-icon">
      <!-- Rectángulo cuadrado con líneas -->
      <rect x="6" y="6" width="52" height="42" rx="0" stroke="#0f479d" stroke-width="4" fill="none"/>
      <!-- Líneas horizontales dentro -->
      <line x1="14" y1="18" x2="50" y2="18" stroke="#0f479d" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="14" y1="26" x2="50" y2="26" stroke="#0f479d" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="14" y1="34" x2="38" y2="34" stroke="#0f479d" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Cola triangular abajo -->
      <path d="M 26 48 L 32 58 L 38 48 Z" fill="#0f479d" stroke="#0f479d" stroke-width="2" stroke-linejoin="miter"/>
    </svg>
    <span class="mm-btn-text">Mensaje</span>
  `;
  btn.setAttribute(
    'aria-label',
    `Enviar mensaje al profesorado de ${courseName}`,
  );
  btn.type = 'button';

  btn.addEventListener('click', async (e) => {
    e.preventDefault();
    e.stopPropagation();

    btn.disabled = true;
    btn.classList.add('mm-loading');

    try {
      // Abrir directamente la bandeja de entrada del curso
      // No necesitamos resolver docentes porque usamos local_mail plugin
      openCourseInbox(courseId);
    } catch (err) {
      log('Error al abrir bandeja de curso:', err);
      showToast('Error al abrir bandeja. Inténtalo de nuevo.', 'error');
    } finally {
      btn.disabled = false;
      btn.classList.remove('mm-loading');
    }
  });

  // Insertar en ubicación adecuada (buscar contenedor de acciones/links)
  const actionContainer = card.querySelector(
    '[class*="action"], [class*="link"], .card-footer, .course-info-container',
  );
  if (actionContainer) {
    actionContainer.appendChild(btn);
  } else {
    // Fallback: al final de la tarjeta
    card.appendChild(btn);
  }

  log('Botón inyectado en curso:', courseId, courseName);
}

// ====================================
// 7. ESCANEO Y DETECCIÓN DE CURSOS
// ====================================

function scanAndInject() {
  // Selectores típicos para tarjetas de curso en dashboard Moodle (tema Boost y variantes)
  const selectors = [
    '[data-region="course-content"] .card',
    '.dashboard-card',
    '.course-listitem',
    '[class*="coursebox"]',
    '.course-info-container',
  ];

  const cards = [];
  selectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      if (!cards.includes(el)) cards.push(el);
    });
  });

  cards.forEach((card) => {
    const courseId = extractCourseId(card);
    if (!courseId) return;

    const courseName = extractCourseName(card);
    injectButton(card, courseId, courseName);
  });
}

// ====================================
// 8. INICIALIZACIÓN Y OBSERVER
// ====================================

function init() {
  log('Inicializando extensión Botón Mensaje Moodle...');

  // Escaneo inicial
  scanAndInject();

  // MutationObserver para cambios dinámicos
  const observer = new MutationObserver((mutations) => {
    scanAndInject();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  log('Observer activo. Extensión lista.');
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
