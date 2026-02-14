# 🐛 Troubleshooting Guide - Botón Mensaje Moodle

## 🔧 Problema resuelto: Error 404 al pulsar botón "Mensaje"

### Síntomas
- Al hacer clic en el botón "Mensaje" de un curso, se abría una página con error 404 "Not Found"
- En la consola del navegador aparecían errores de recursos no encontrados

### Causa raíz
La función `detectMessageBaseUrl()` estaba devolviendo una URL que terminaba en `/message/`, y luego `openMessageTo()` añadía otra vez `/message/index.php`, resultando en URLs duplicadas tipo:
```
https://educacionadistancia.juntadeandalucia.es/message//message/index.php?id=123
```

### Solución aplicada ✅
1. **Modificado `detectMessageBaseUrl()`**: Ahora devuelve solo el dominio base (`https://educacionadistancia.juntadeandalucia.es`)
2. **Actualizado `openMessageTo()`**: Construye la URL completa correctamente
3. **Activado modo DEBUG**: Para diagnosticar problemas futuros

---

## 📋 Cómo verificar la corrección

### 1. Recargar la extensión
1. Ve a `chrome://extensions/`
2. Busca "Botón Mensaje Moodle"
3. Haz clic en el icono de recarga (🔄)

### 2. Abrir la consola del navegador
1. Presiona `F12` o clic derecho → "Inspeccionar"
2. Ve a la pestaña "Console"

### 3. Probar el botón "Mensaje"
1. Ve al dashboard de Moodle: `https://educacionadistancia.juntadeandalucia.es/my/`
2. Haz clic en cualquier botón "Mensaje"
3. **Observa la consola** - deberías ver mensajes como:
```
[MM] Abriendo mensaje a userId: 12345
[MM] URL generada: https://educacionadistancia.juntadeandalucia.es/message/index.php?id=12345
[MM] Formatos alternativos disponibles: [...]
```

### 4. Verificar que la URL es correcta
La URL que se abre debe ser similar a:
```
https://educacionadistancia.juntadeandalucia.es/message/index.php?id=USERID
```

**NO** debe tener duplicación de `/message/`

---

## 🔍 Logs de diagnóstico (DEBUG mode)

Con `DEBUG = true`, la extensión muestra información detallada en la consola:

| Log | Significado |
|-----|-------------|
| `[MM] Inicializando extensión...` | La extensión se cargó correctamente |
| `[MM] Botón inyectado en curso: 123 NombreCurso` | Se añadió el botón a un curso |
| `[MM] Caché válida para curso 123` | Se encontró caché de docentes |
| `[MM] Enlace de mensajes encontrado: URL` | Se detectó el enlace de mensajería en el DOM |
| `[MM] Base URL detectada: URL` | URL base extraída |
| `[MM] Abriendo mensaje a userId: 456` | Se está abriendo la mensajería |
| `[MM] Docentes encontrados (fetch): [...]` | Lista de docentes obtenida de participantes |

---

## ⚠️ Problemas conocidos y soluciones

### La URL de mensajería aún no funciona

**Posibles causas:**
1. **Versión diferente de Moodle**: La URL puede variar según la versión

**Solución:**
Mira los logs en consola y busca `URL generada:`. Si esa URL no funciona, prueba manualmente estos formatos:
- `https://educacionadistancia.juntadeandalucia.es/message/index.php?id=USERID`
- `https://educacionadistancia.juntadeandalucia.es/message/index.php?user1=USERID`
- `https://educacionadistancia.juntadeandalucia.es/message/index.php?user=USERID`

Luego modifica `openMessageTo()` en `content_script.js` para usar el formato correcto.

### No se detectan docentes

**Solución:**
El sistema tiene 3 capas de fallback:
1. **DOM de la tarjeta** (más rápido)
2. **Fetch a participantes** (requiere acceso a `/user/index.php?id=COURSEID`)
3. **Fallback**: Abre la página de participantes

Si ninguna funciona, verifica que:
- Tienes acceso a la página de participantes del curso
- El curso tiene docentes asignados
- Los roles de docentes tienen nombres típicos ("Teacher", "Profesor", etc.)

### Botones duplicados

**Solución:**
Recarga la extensión en `chrome://extensions/` (icono 🔄)

---

## 🛠️ Desactivar logs (producción)

Una vez verificado que todo funciona, desactiva DEBUG:

1. Abre `content/content_script.js`
2. Cambia la línea 7:
```javascript
const DEBUG = false; // Desactivado para producción
```
3. Guarda y recarga la extensión

---

## 📊 Próximos pasos

Si encuentras que la URL de mensajería necesita un formato diferente, por favor:

1. **Anota la URL que SÍ funciona** (navegando manualmente)
2. **Compártela** para ajustar el código
3. **Modifica** la línea 263-268 de `content_script.js` según sea necesario

**Ejemplo de ajuste manual:**
```javascript
// Si la URL correcta es: /message/index.php?user1=ID
const urlFormats = [
  `${baseUrl}/message/index.php?user1=${userId}`, // ← Cambiar aquí
  // ... otros formatos
];
```

---

## ✅ Estado actual

- ✅ DEBUG activado
- ✅ Bug de URL duplicada corregido
- ✅ Múltiples formatos de URL disponibles
- ✅ Logs detallados para diagnóstico

**La extensión está lista para probar nuevamente.** 🚀
