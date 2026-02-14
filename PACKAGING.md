# 📦 Guía de Empaquetado para Chrome Web Store

Esta guía te ayudará a empaquetar la extensión para subirla a la Chrome Web Store.

---

## ✅ Pre-requisitos

Antes de empaquetar, verifica que:

- [ ] Has ejecutado `node generate_icons.js` y existen los 3 iconos en `/assets/`
- [ ] Has probado la extensión en modo desarrollador ("Load unpacked")
- [ ] La extensión funciona correctamente en el dominio objetivo
- [ ] Has actualizado el campo `version` en `manifest.json` si es necesario

---

## 📂 Contenido del paquete

El ZIP debe incluir **SOLO** estos archivos:

```
manifest.json
content/
  ├── content_script.js
  └── content_style.css
assets/
  ├── icon16.png
  ├── icon48.png
  └── icon128.png
README.md
PRIVACY.md
LICENSE
```

❌ **NO incluir**:
- `generate_icons.js` (solo para desarrollo)
- `.gitignore`
- `node_modules/`
- Archivos de sistema (`.DS_Store`, `Thumbs.db`)
- `PACKAGING.md` (este archivo)

---

## 🗜️ Crear el ZIP

### Opción 1: PowerShell (Windows)

```powershell
# Desde la carpeta raíz del proyecto
Compress-Archive -Path manifest.json,content,assets,README.md,PRIVACY.md,LICENSE -DestinationPath moodle-message-button-v1.0.0.zip
```

### Opción 2: Línea de comandos (Windows)

```cmd
cd c:\Users\Maribel\Desktop\moodle-message-button
powershell -Command "Compress-Archive -Path manifest.json,content,assets,README.md,PRIVACY.md,LICENSE -DestinationPath moodle-message-button.zip"
```

### Opción 3: Explorador de archivos (Windows)

1. Selecciona SOLO los archivos/carpetas listados arriba
2. Clic derecho → "Enviar a" → "Carpeta comprimida"
3. Renombra el archivo a `moodle-message-button-v1.0.0.zip`

### Opción 4: 7-Zip / WinRAR (si lo tienes instalado)

1. Selecciona los archivos/carpetas
2. Clic derecho → "Añadir a archivo..."
3. Formato: ZIP
4. Nombre: `moodle-message-button-v1.0.0.zip`

---

## ✅ Verificar el ZIP

Antes de subir, abre el ZIP y verifica:

- ✅ `manifest.json` está en la raíz (no dentro de una subcarpeta)
- ✅ Carpetas `content/` y `assets/` están en la raíz
- ✅ Los 3 iconos PNG están en `assets/`
- ✅ No hay archivos innecesarios (`.DS_Store`, `node_modules`, etc.)

**Estructura correcta del ZIP**:
```
moodle-message-button.zip
├── manifest.json
├── content/
│   ├── content_script.js
│   └── content_style.css
├── assets/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── README.md
├── PRIVACY.md
└── LICENSE
```

❌ **Estructura INCORRECTA** (carpeta extra):
```
moodle-message-button.zip
└── moodle-message-button/  ← NO DEBE HABER ESTA CARPETA
    ├── manifest.json
    └── ...
```

---

## 📤 Subir a Chrome Web Store

### 1. Crear cuenta de desarrollador

- Ve a: https://chrome.google.com/webstore/devconsole
- Paga la tarifa única de registro ($5 USD)

### 2. Subir la extensión

1. Clic en **"New Item"**
2. Sube el archivo ZIP
3. Rellena la información requerida:
   - **Nombre**: Botón Mensaje Moodle
   - **Descripción breve**: (ver más abajo)
   - **Descripción detallada**: (puedes usar partes del README.md)
   - **Categoría**: Productivity
   - **Idioma**: Español (si es la audiencia principal)

### 3. Descripción breve (420 caracteres máx)

```
Añade un botón "Mensaje" en cada curso del dashboard de Moodle para contactar rápidamente con el profesorado sin navegar por menús. Compatible con educacionadistancia.juntadeandalucia.es. Sin telemetría, 100% privado.
```

### 4. Capturas de pantalla

**Requerimientos**:
- Tamaño: 1280x800 o 640x400
- Formato: PNG o JPG
- Mínimo: 1 captura

**Sugerencias**:
1. Dashboard **antes** de instalar (sin botón)
2. Dashboard **después** de instalar (con botón "Mensaje" visible)
3. Selector de docentes (si hay múltiples)

Usa herramientas como:
- Recorte de pantalla de Windows (Win + Shift + S)
- ShareX (gratuito)
- Lightshot

### 5. Icono de la tienda

- Tamaño: **128x128 px**
- Ya lo tienes: `assets/icon128.png`

### 6. Imagen promocional (opcional, pero recomendado)

- Tamaño: **440x280 px**
- Sugerencia: diseño simple con el logo + texto "Botón Mensaje Moodle"

### 7. Política de privacidad

En el campo "Privacy Policy", pega:

```
https://github.com/TU_USUARIO/moodle-message-button/blob/main/PRIVACY.md
```

O copia/pega el contenido de `PRIVACY.md` directamente.

### 8. Justificación de permisos

Chrome puede pedirte que justifiques los permisos. Usa:

**Para `https://educacionadistancia.juntadeandalucia.es/*`**:
```
La extensión necesita acceder al DOM del sitio para insertar el botón "Mensaje" 
en cada curso y navegar a páginas internas (lista de participantes) para 
identificar a los docentes del curso.
```

**Para `storage`**:
```
Se utiliza chrome.storage.local para cachear localmente la lista de docentes 
por curso (TTL: 7 días) y mejorar el rendimiento, evitando cargas repetidas.
```

### 9. Revisión y publicación

- Marca la casilla de conformidad con las políticas
- Haz clic en **"Submit for Review"**
- El proceso de revisión tarda **1-3 días** (a veces más)

---

## 🔄 Actualizar una versión existente

1. Incrementa el número de `version` en `manifest.json` (ej: `1.0.0` → `1.0.1`)
2. Crea un nuevo ZIP con los pasos anteriores
3. En el Developer Dashboard, edita la extensión existente
4. Sube el nuevo ZIP
5. Describe los cambios en "What's new in this version"
6. Submit for review

---

## ⚠️ Errores comunes

| Error | Solución |
|-------|----------|
| "Manifest file is missing or unreadable" | `manifest.json` debe estar en la raíz del ZIP, no en una subcarpeta |
| "Icon not found" | Verifica que `assets/icon16.png`, etc. existan y la ruta en `manifest.json` sea correcta |
| "Invalid manifest version" | Usa `"manifest_version": 3` |
| "Permissions too broad" | Evita `<all_urls>`, usa solo el host específico |
| "External code execution" | No uses `eval()` ni cargues scripts remotos |

---

## 📝 Checklist final antes de subir

- [ ] Versión actualizada en `manifest.json`
- [ ] Extension probada en modo desarrollador
- [ ] ZIP creado con estructura correcta
- [ ] Capturas de pantalla listas (mínimo 1)
- [ ] Descripciones escritas
- [ ] Política de privacidad accesible
- [ ] Justificación de permisos preparada

---

¡Buena suerte con la publicación! 🚀
