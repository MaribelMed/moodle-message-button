# Changelog - Botón Mensaje Moodle

## [v1.0.2] - 2026-02-14 (Producción)

### ✨ Changed
- Desactivado modo DEBUG para producción
- Preparado para despliegue en Chrome Web Store

---

## [v1.0.1] - 2026-02-14

### 🔧 Fixed
- **Critical**: Corregido error 404 al pulsar botón "Mensaje"
  - **Causa**: Este Moodle usa el plugin `local_mail` en lugar del sistema estándar de mensajería
  - **Solución**: Cambiada la URL de `/message/index.php?id=USER_ID` a `/formacionprofesional/local/mail/view.php?t=inbox&c=COURSE_ID`

### ✨ Changed
- **Simplificación**: Eliminada toda la lógica de resolución de docentes
  - Ya no es necesario detectar docentes individuales
  - El botón abre directamente la bandeja de entrada del curso
  - Mucho más rápido y fiable

### 📝 Technical Details
- El plugin `local_mail` implementa un sistema de correo interno por curso
- Cada curso tiene su propia bandeja de entrada compartida
- La URL usa el parámetro `c=COURSE_ID` en lugar de destinatarios individuales
- Eliminadas funciones: `resolveTeachers()`, `fetchTeachersFromParticipants()`, `extractTeachersFromCard()`, `showTeacherPicker()`

---

## [v1.0.0] - 2026-02-14 (Initial Release)

### ✨ Features
- Botón "Mensaje" en cada tarjeta de curso
- Detección automática de cursos en el dashboard
- MutationObserver para soporte de renderizado dinámico
- Caché local con chrome.storage.local
- Modo DEBUG configurable

### 🔐 Security & Privacy
- Sin dependencias externas
- Sin telemetría
- Permisos mínimos (solo host específico + storage)
- Manifest V3 compliant
