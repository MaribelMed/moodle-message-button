# Botón Mensaje Moodle

**Extensión para Google Chrome** que añade un acceso directo "Mensaje" en cada curso del dashboard de Moodle para contactar rápidamente con el profesorado.

---

## 🎯 Propósito

Reducir la fricción al contactar con docentes desde la vista de cursos/tablero en Moodle, eliminando la necesidad de navegar por múltiples menús.

---

## ✨ Características

- ✅ **Botón "Mensaje"** en cada tarjeta de curso del dashboard
- ✅ **Apertura directa** a la bandeja de entrada del curso (plugin local_mail)
- ✅ **Sin dependencias externas**: 100% JavaScript/DOM/CSS nativo
- ✅ **Privacidad total**: cero telemetría, cero servidores externos
- ✅ **Render dinámico**: soporta cambios AJAX con `MutationObserver`

---

## 🔐 Permisos (justificación)

| Permiso                                             | Propósito                                                                                 |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `https://educacionadistancia.juntadeandalucia.es/*` | Necesario para insertar el botón en el DOM y navegar a páginas internas del curso         |
| `storage`                                           | Cachear localmente la lista de docentes por curso (mejora rendimiento, reduce peticiones) |

**La extensión NO solicita permisos amplios** como `<all_urls>` ni `tabs`.

---

## 📦 Instalación (modo desarrollador)

### Requisitos

- Google Chrome versión 88 o superior
- Acceso al sitio Moodle: `https://educacionadistancia.juntadeandalucia.es/`

### Pasos

1. **Genera los iconos** (si no existen):
   ```bash
   node generate_icons.js
   ```
2. **Abre Chrome** y navega a:

   ```
   chrome://extensions/
   ```

3. **Activa el "Modo de desarrollador"** (esquina superior derecha)

4. **Clic en "Cargar extensión sin empaquetar"**

5. **Selecciona la carpeta** `moodle-message-button`

6. ✅ La extensión aparecerá en la lista y estará activa

---

## 🚀 Uso

1. Ve al **dashboard/tablero de cursos** en Moodle
2. Verás un botón **"Mensaje"** 💬 en cada tarjeta de curso
3. **Haz clic** en el botón → se abre la bandeja de entrada del curso

---

## 🛠️ Troubleshooting

### El botón no aparece

- **Verifica** que estás en el dashboard de cursos (`/my/` o `/course/`)
- **Recarga** la página (F5)
- **Abre la consola** (F12) y busca errores (con `DEBUG = true` en `content_script.js`)
- **Comprueba** que la extensión está activa en `chrome://extensions/`

### El botón aparece duplicado

- Esto no debería ocurrir (hay protección con `data-mm-injected`)
- Si ocurre, desactiva y reactiva la extensión

### No se detectan docentes

- La extensión intenta:
  1. Extraer desde el DOM de la tarjeta
  2. Hacer fetch a `/user/index.php?id=COURSE_ID`
  3. Fallback: abrir participantes
- Si el curso no tiene docentes asignados o la página de participantes no es accesible, se usa el fallback

### El mensaje no se abre con el destinatario correcto

- La URL de mensajería varía según la versión de Moodle
- La extensión detecta automáticamente la ruta base desde el DOM
- Si falla, puedes modificar `detectMessageBaseUrl()` en `content_script.js`

---

## 🧩 Compatibilidad

- ✅ **Chrome** 88+
- ✅ **Edge** (Chromium) 88+
- ⚠️ **Firefox**: requiere conversión a Manifest V2 o adaptación
- ✅ **Temas Moodle**: Boost, Classic (otros temas pueden requerir ajustar selectores)

---

## 📂 Estructura del proyecto

```
moodle-message-button/
├── manifest.json              # Configuración Manifest V3
├── content/
│   ├── content_script.js      # Inyección de botón + lógica de resolución
│   └── content_style.css      # Estilos del botón y modal
├── assets/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── generate_icons.js          # Script para generar iconos desde base64
├── README.md                  # Este archivo
└── PRIVACY.md                 # Política de privacidad
```

---

## 🔄 Actualizar la extensión

1. Haz cambios en los archivos
2. Ve a `chrome://extensions/`
3. Haz clic en el **icono de recarga** (🔄) de la extensión

---

## 🐛 Reportar problemas

Abre un issue con:

- Versión de Chrome
- Tema de Moodle (si lo conoces)
- Captura de pantalla (opcional)
- Log de consola con `DEBUG = true`

---

## 📜 Licencia

Este proyecto es de código abierto. Consulta el archivo `LICENSE` para más detalles.

---

## 👤 Autor

Desarrollado para mejorar la experiencia de uso de Moodle en entornos educativos.

---

## 🙏 Agradecimientos

A la comunidad de estudiantes y docentes que identificaron la necesidad de un acceso más rápido a la mensajería en Moodle.
