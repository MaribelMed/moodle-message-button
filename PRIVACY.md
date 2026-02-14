# Política de Privacidad - Botón Mensaje Moodle

**Última actualización**: 14 de febrero de 2026

---

## 📋 Resumen ejecutivo

**Botón Mensaje Moodle** es una extensión de navegador que respeta totalmente tu privacidad:

- ✅ **No recopila datos personales**
- ✅ **No envía información a servidores externos**
- ✅ **No utiliza analítica ni telemetría**
- ✅ **Opera exclusivamente en tu navegador**

---

## 🔍 ¿Qué datos maneja la extensión?

### Datos procesados localmente

La extensión accede a la siguiente información **solo dentro de tu navegador** y **nunca sale de tu dispositivo**:

1. **IDs de cursos**: para identificar en qué curso hacer clic
2. **IDs de usuarios docentes**: para abrir la mensajería con el destinatario correcto
3. **Nombres de docentes y cursos**: para mostrar información contextual en el selector

### Datos almacenados localmente (caché)

Para mejorar el rendimiento, la extensión guarda **temporalmente** en `chrome.storage.local`:

- **Qué se guarda**: lista de docentes por curso (ID y nombre)
- **Dónde**: almacenamiento local del navegador (no sincronizado con la nube)
- **Cuánto tiempo**: máximo 7 días (se borra automáticamente tras expirar)
- **Propósito**: evitar cargar repetidamente la lista de participantes del curso

**Puedes borrar esta caché en cualquier momento**:

1. Ve a `chrome://extensions/`
2. Busca "Botón Mensaje Moodle"
3. Haz clic en "Eliminar datos de almacenamiento" (opción avanzada)

---

## 🚫 ¿Qué NO hace la extensión?

- ❌ **No lee el contenido** de tus mensajes privados
- ❌ **No registra tu actividad** en Moodle
- ❌ **No comparte datos** con terceros
- ❌ **No utiliza cookies propias** (usa la sesión de Moodle ya existente)
- ❌ **No envía datos** a servidores remotos (ni del desarrollador ni de terceros)
- ❌ **No ejecuta código remoto** ni inyecta scripts externos
- ❌ **No rastrea tu navegación** fuera del dominio de Moodle

---

## 🔐 Seguridad

### Permisos solicitados y su justificación

| Permiso                                             | Propósito                                                                                                       |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `https://educacionadistancia.juntadeandalucia.es/*` | Necesario para insertar el botón en el DOM y acceder a páginas internas del curso (ej.: lista de participantes) |
| `storage`                                           | Guardar caché local de docentes para mejorar rendimiento                                                        |

### Cumplimiento de normativas

- ✅ **RGPD (Europa)**: no hay transferencia de datos personales
- ✅ **Chrome Web Store Policies**: permisos mínimos, sin ofuscación de código
- ✅ **CSP (Content Security Policy)**: no se ejecuta código remoto

---

## 🌐 Conexiones de red

La extensión **no realiza peticiones a servidores externos**.

Las únicas peticiones que realiza son **dentro del dominio de Moodle**:

- `GET /user/index.php?id=COURSE_ID` (para obtener lista de participantes)
- Navegación a páginas de mensajería internas de Moodle

Estas peticiones:

- Usan tus **credenciales existentes** (sesión de Moodle)
- Son idénticas a las que harías navegando manualmente
- **No salen del dominio** `educacionadistancia.juntadeandalucia.es`

---

## 📊 Analítica y telemetría

**Ninguna.**

La extensión no incluye:

- Google Analytics
- Mixpanel
- Sentry
- Ninguna herramienta de tracking

---

## 🔄 Cambios en esta política

Si en el futuro se añaden funcionalidades que requieran cambios en la política de privacidad:

1. Se actualizará este documento
2. Se incrementará el número de versión de la extensión
3. Se notificará en las notas de la versión

---

## 📧 Contacto

Si tienes preguntas sobre privacidad, puedes:

- Abrir un issue en el repositorio del proyecto
- Revisar el código fuente (es 100% open source)

---

## 📜 Declaración final

**Botón Mensaje Moodle** está diseñada con el principio de **privacidad por defecto**:

> "La extensión nunca verá, guardará ni compartirá tus conversaciones, calificaciones, tareas ni ningún dato personal más allá de lo estrictamente necesario para insertar un botón que abre la mensajería de Moodle."

Si tienes dudas, puedes inspeccionar el código fuente completo en `content/content_script.js` y verificar que no hay llamadas externas.

---

**Gracias por confiar en esta extensión.** 🙏
