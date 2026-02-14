# 🖼️ Cómo crear los iconos desde tu imagen

## Opción 1: Script Python (Recomendado)

### Paso 1: Instalar Pillow
```bash
pip install Pillow
```

### Paso 2: Guardar tu imagen
1. Guarda la imagen del mensaje azul como `icon_base.png` en la carpeta del proyecto
2. O usa cualquier nombre y cámbialo en `resize_icon.py` línea 10

### Paso 3: Ejecutar el script
```bash
python resize_icon.py
```

✅ Esto creará automáticamente:
- `assets/icon16.png` (16×16)
- `assets/icon48.png` (48×48)
- `assets/icon128.png` (128×128)

---

## Opción 2: Herramienta online (Sin instalar nada)

### Usar ImageResizer.com

1. Ve a: https://imageresizer.com/
2. Sube tu imagen del mensaje azul
3. Redimensiona a **128×128** → Descarga como `icon128.png`
4. Repite para **48×48** → Descarga como `icon48.png`
5. Repite para **16×16** → Descarga como `icon16.png`
6. Mueve los 3 archivos a la carpeta `/assets/`

### Usar Squoosh (de Google)

1. Ve a: https://squoosh.app/
2. Arrastra tu imagen
3. En "Resize":
   - Width: 128, Height: 128
   - Method: Lanczos3 (mejor calidad)
4. Descarga como `icon128.png`
5. Repite para 48×48 y 16×16
6. Mueve a `/assets/`

---

## Opción 3: Paint / Photoshop / GIMP

### Con Paint (Windows)

1. Abre tu imagen en Paint
2. Inicio → Cambiar tamaño
3. Desmarca "Mantener relación de aspecto"
4. Píxeles: 128 × 128
5. Guardar como → PNG → `icon128.png`
6. Repite para 48×48 y 16×16

### Con GIMP (gratis, profesional)

1. Descarga GIMP: https://www.gimp.org/
2. Abre tu imagen
3. Imagen → Escalar imagen
4. Tamaño: 128 × 128
5. Interpolación: Cúbica (mejor calidad)
6. Exportar como PNG → `icon128.png`
7. Repite para otros tamaños

---

## ✅ Verificar que funcionó

Después de crear los iconos:

1. **Recarga la extensión** en Chrome:
   ```
   chrome://extensions/ → Botón Mensaje Moodle → 🔄
   ```

2. **Verifica visualmente**:
   - El icono de 16×16 aparece en la barra de extensiones
   - El icono de 48×48 en la página de gestión
   - El icono de 128×128 estará listo para Chrome Web Store

---

## 🎯 ¿Qué opción elegir?

- **Script Python** = Rápido y automático (si tienes Python)
- **Online** = Fácil, sin instalar nada
- **Paint** = Ya lo tienes en Windows, rápido
- **GIMP** = Mejor calidad, más control

Recomiendo: **Script Python** (un solo comando) u **Online** (sin instalar).
