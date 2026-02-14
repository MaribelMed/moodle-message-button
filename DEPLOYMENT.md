# 🚀 Guía de Despliegue - Chrome Web Store

## 📋 Preparación (COMPLETO ✅)

- ✅ Extensión funciona correctamente
- ✅ DEBUG mode desactivado
- ✅ Versión actualizada a 1.0.2
- ⚠️ **PENDIENTE**: Crear iconos profesionales

---

## 🎨 Paso 1: Crear iconos profesionales

Los iconos actuales son básicos. Para la Chrome Web Store necesitas iconos más profesionales.

### Herramientas recomendadas:

1. **Canva** (recomendado, gratis): https://www.canva.com/
   - Busca plantillas "app icon" o "chrome extension icon"
   - Usa colores: azul (#0066cc) y blanco
   - Diseño: Sobre de mensaje o burbuja de chat

2. **Figma** (gratis): https://www.figma.com/
   - Más profesional, requiere algo de práctica

3. **Adobe Express** (gratis): https://www.adobe.com/express/
   - Plantillas prediseñadas de iconos

4. **Contratar en Fiverr** (5-20 USD):
   - Busca "chrome extension icon design"
   - Especifica: "Icono para extensión de mensajería educativa, colores azul y blanco"

### Tamaños necesarios:

| Tamaño | Uso | Descripción |
|--------|-----|-------------|
| **16x16 px** | Favicon en la barra de extensiones | Diseño muy simple, solo el icono principal |
| **48x48 px** | Página de gestión de extensiones | Diseño medio, puede tener más detalles |
| **128x128 px** | Chrome Web Store y instalación | Diseño completo, más elaborado |
| **440x280 px** | Imagen promocional (opcional) | Banner mostrando la funcionalidad |

### Consejos de diseño:

- **Color principal**: Azul (#0066cc) - profesional y educativo
- **Fondo**: Blanco o transparente
- **Símbolo**: Sobre de correo, burbuja de mensaje, o icono de chat
- **Estilo**: Flat design, moderno, limpio
- **NO incluir texto** en los iconos pequeños (16, 48, 128)

### Una vez tengas los iconos:

1. Guárdalos como PNG en la carpeta `/assets/` con nombres:
   - `icon16.png`
   - `icon48.png`
   - `icon128.png`

2. (Opcional) Guarda la imagen promocional como:
   - `promo_440x280.png`

---

## 📦 Paso 2: Empaquetar para Chrome Web Store

### 2.1 Verificar contenido

Asegúrate de que tienes estos archivos:

```
✅ manifest.json
✅ content/content_script.js
✅ content/content_style.css
✅ assets/icon16.png
✅ assets/icon48.png
✅ assets/icon128.png
✅ README.md
✅ PRIVACY.md
✅ LICENSE
✅ CHANGELOG.md
```

### 2.2 Crear el ZIP

**PowerShell**:
```powershell
Compress-Archive -Path manifest.json,content,assets,README.md,PRIVACY.md,LICENSE,CHANGELOG.md -DestinationPath chrome-web-store.zip -Force
```

**O manualmente**:
1. Selecciona los archivos/carpetas listados arriba
2. Clic derecho → "Enviar a" → "Carpeta comprimida"
3. Nombra el archivo: `chrome-web-store.zip`

### 2.3 Verificar el ZIP

Abre el ZIP y confirma:
- ✅ `manifest.json` está en la raíz (NO dentro de una subcarpeta)
- ✅ Todas las carpetas están en la raíz
- ✅ NO hay archivos extra (generate_icons.js, .vscode, etc.)

---

## 🌐 Paso 3: Publicar en Chrome Web Store

### 3.1 Crear cuenta de desarrollador

1. Ve a: https://chrome.google.com/webstore/devconsole
2. Inicia sesión con tu cuenta de Google
3. **Paga la tarifa única de registro**: $5 USD (una sola vez, para siempre)
4. Acepta los términos del programa para desarrolladores

### 3.2 Subir la extensión

1. En el Developer Dashboard, haz clic en **"New Item"**
2. Haz clic en **"Choose file"** y selecciona `chrome-web-store.zip`
3. Espera a que se suba y se valide (puede tardar 1-2 minutos)

### 3.3 Rellenar información del Store Listing

#### Texto del listado

**Nombre de la extensión**:
```
Botón Mensaje Moodle
```

**Descripción breve** (132 caracteres máx):
```
Acceso rápido a la mensajería de cada curso en Moodle con un solo clic.
```

**Descripción detallada**:
```
Botón Mensaje Moodle añade un acceso directo "Mensaje" en cada tarjeta de curso del dashboard de Moodle educacionadistancia.juntadeandalucia.es.

✨ Características:
• Botón "Mensaje" visible en cada curso
• Apertura directa de la bandeja de entrada del curso
• Sin dependencias externas
• Privacidad total: sin telemetría, sin servidores externos
• Compatible con el plugin local_mail de Moodle

🔐 Privacidad:
Esta extensión NO recopila ningún dato personal. Opera exclusivamente en tu navegador y solo accede al dominio especificado. No hay llamadas a servidores externos ni analítica.

📋 Permisos:
• Acceso a educacionadistancia.juntadeandalucia.es: necesario para insertar el botón en el DOM
• Storage: caché local opcional para mejorar rendimiento

ℹ️ Nota: Esta extensión está diseñada específicamente para el Moodle de Educación a Distancia de la Junta de Andalucía.
```

**Categoría**:
```
Productivity
```

**Idioma**:
```
Español
```

#### Iconos y capturas

**Icono del Store** (128x128):
- Sube `assets/icon128.png`

**Capturas de pantalla** (al menos 1, recomendado 2-3):

Tamaños aceptados: **1280x800** o **640x400**

Sugerencias de capturas:
1. **Dashboard con el botón visible**: Muestra las tarjetas de curso con el botón "Mensaje"
2. **Bandeja de entrada abierta**: Después de hacer clic en el botón
3. **(Opcional) Comparación antes/después**: Lado a lado

Para crear capturas:
- Usa **Win + Shift + S** (Recortes de Windows)
- O **ShareX** (gratuito): https://getsharex.com/
- Asegúrate de que tengan el tamaño correcto (1280x800 recomendado)

**Imagen promocional** (opcional, 440x280):
- Si la creaste, súbela aquí

#### Privacidad y permisos

**Política de privacidad**:

Opción 1 - URL pública (si tienes GitHub):
```
https://github.com/TU_USUARIO/moodle-message-button/blob/main/PRIVACY.md
```

Opción 2 - Texto directo:
```
Copia y pega el contenido completo de PRIVACY.md
```

**Justificación de permisos**:

Chrome te pedirá que justifiques cada permiso:

**Para `https://educacionadistancia.juntadeandalucia.es/*`**:
```
La extensión necesita acceder al DOM del sitio para:
1. Detectar las tarjetas de curso en el dashboard
2. Insertar el botón "Mensaje" en cada tarjeta
3. Abrir la bandeja de entrada del curso al hacer clic

Sin este permiso, la extensión no puede funcionar.
```

**Para `storage`**:
```
Opcional: Se utiliza chrome.storage.local para cachear de forma local 
la configuración del usuario (si se implementa en futuras versiones).
Actualmente NO se almacenan datos personales.
```

### 3.4 Distribuir

**Visibilidad**:
- Marca: **"Public"** (si quieres que cualquiera la encuentre)
- O **"Unlisted"** (solo accesible con el enlace directo)

**Regiones**:
- Deja "Todas las regiones" o selecciona solo "España"

### 3.5 Enviar para revisión

1. Revisa toda la información
2. Marca la casilla: "I certify that this item complies with the program policies"
3. Haz clic en **"Submit for Review"**

---

## ⏳ Paso 4: Esperar revisión

- **Tiempo de revisión**: Entre 1-5 días laborales (a veces más)
- **Notificaciones**: Recibirás emails en cada etapa
- **Estados posibles**:
  - ✅ **Approved**: Publicada y disponible
  - ⚠️ **Pending Review**: Esperando revisión
  - ❌ **Rejected**: Necesita correcciones (te dirán qué arreglar)

### Si es rechazada:

Lee el email de rechazo cuidadosamente. Los motivos comunes:
- Permisos demasiado amplios (ya los tienes mínimos)
- Falta de política de privacidad (ya la tienes)
- Descripción poco clara (ajústala si es necesario)
- Capturas de pantalla faltantes o de mala calidad

Corrige lo solicitado y reenvía.

---

## 🎉 Paso 5: ¡Publicada!

Una vez aprobada:

1. Recibirás un **enlace público** tipo:
   ```
   https://chrome.google.com/webstore/detail/ID_DE_TU_EXTENSION
   ```

2. Los usuarios podrán instalarla haciendo clic en **"Add to Chrome"**

3. Aparecerá en búsquedas si la hiciste pública

---

## 📊 Post-publicación

### Actualizaciones futuras

Para subir una nueva versión:

1. Incrementa el número de `version` en `manifest.json`
2. Añade los cambios en `CHANGELOG.md`
3. Crea un nuevo ZIP
4. En el Developer Dashboard, edita la extensión existente
5. Sube el nuevo ZIP en la pestaña "Package"
6. Describe los cambios en "What's new"
7. Submit for review

### Estadísticas

En el Developer Dashboard verás:
- Número de usuarios
- Instalaciones por semana
- Desinstalaciones
- Valoraciones y reseñas

---

## ✅ Checklist final antes de publicar

- [ ] Iconos profesionales creados (16, 48, 128 px)
- [ ] DEBUG desactivado (`DEBUG = false`)
- [ ] Versión actualizada a 1.0.2
- [ ] ZIP creado correctamente
- [ ] Descripción breve y detallada preparadas
- [ ] Capturas de pantalla tomadas (1280x800)
- [ ] Política de privacidad lista
- [ ] Justificación de permisos preparada
- [ ] Cuenta de desarrollador creada ($5 pagados)
- [ ] Todo revisado y listo para subir

---

## 💡 Consejos finales

1. **Capturas de calidad**: Son lo primero que ven los usuarios, invierte tiempo en ellas
2. **Descripción clara**: Explica qué hace, para quién es, y por qué es útil
3. **Responde reseñas**: Aunque sean negativas, una respuesta profesional ayuda
4. **Actualiza regularmente**: Muestra que la extensión está mantenida
5. **Promociona**: Compártela en foros de estudiantes, redes sociales, etc.

---

¿Listo para crear los iconos? Te recomiendo **Canva** (gratis y fácil) o contratar en Fiverr si quieres algo muy profesional.
