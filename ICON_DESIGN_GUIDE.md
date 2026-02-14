# 🎨 Guía de Diseño de Iconos - Botón Mensaje Moodle

## 📋 Especificaciones técnicas

### Iconos necesarios

| Tamaño | Archivo | Uso |
|--------|---------|-----|
| 16×16 px | `icon16.png` | Barra de extensiones de Chrome |
| 48×48 px | `icon48.png` | Página de gestión de extensiones |
| 128×128 px | `icon128.png` | Chrome Web Store + página de instalación |
| 440×280 px | `promo_440x280.png` | Banner promocional (opcional) |

---

## 🎨 Concepto de diseño

### Tema: Mensajería educativa simple y confiable

**Símbolo principal**: Elige UNO de estos:
- 💬 **Burbuja de mensaje** (recomendado - más moderno)
- ✉️ **Sobre de correo** (clásico - más formal)
- 📧 **Combinación** sobre + burbuja

### Paleta de colores

**Color principal**: 
- `#0066cc` - Azul profesional (confianza, educación)
- `#0052a3` - Azul oscuro (sombras, detalles)

**Color secundario**:
- `#FFFFFF` - Blanco (fondo)
- `#f0f7ff` - Azul muy claro (highlightsl)

**Estilo**:
- **Flat design** (sin degradados complejos, sin sombras 3D)
- **Bordes redondeados** (modernos, amigables)
- **Líneas limpias** y **formas simples**

---

## 📐 Diseño por tamaño

### icon16.png (16×16 px)

**Complejidad**: MUY SIMPLE

```
Diseño recomendado:
┌──────────────┐
│              │
│   [💬]       │  ← Solo el símbolo, muy simple
│              │     Color sólido azul (#0066cc)
│              │     Fondo blanco
└──────────────┘
```

**Elementos**:
- Solo el símbolo principal (burbuja o sobre)
- Sin texto
- Sin detalles pequeños
- Contraste alto

---

### icon48.png (48×48 px)

**Complejidad**: MEDIO

```
Diseño recomendado:
┌────────────────────────┐
│                        │
│       ┌─────┐          │
│       │ 💬  │          │  ← Símbolo + borde/fondo
│       │     │          │     Puede tener algo de sombreado
│       └─────┘          │
│                        │
└────────────────────────┘
```

**Elementos**:
- Símbolo principal con más detalles
- Puede tener fondo de color suave
- Bordes redondeados
- Pequeño degradado sutil (opcional)

---

### icon128.png (128×128 px)

**Complejidad**: COMPLETO

```
Diseño recomendado:
┌────────────────────────────────┐
│                                │
│        ┌────────────┐          │
│        │            │          │
│        │   💬  →    │          │  ← Símbolo + indicador
│        │            │          │     O símbolo + mini UI
│        └────────────┘          │
│                                │
└────────────────────────────────┘
```

**Elementos**:
- Símbolo principal detallado
- Puede incluir pequeños elementos contextuales (flecha, puntos, etc.)
- Degradado suave
- Sombra sutil

---

### promo_440x280.png (Banner promocional - OPCIONAL)

**Diseño recomendado**:
```
┌───────────────────────────────────────────┐
│  Botón Mensaje Moodle             [Logo]  │
│                                            │
│  ┌─────────┐  ┌─────────┐                │
│  │ Curso 1 │  │ Curso 2 │   ← Mini UI    │
│  │ [Msg ✓] │  │ [Msg ✓] │     del        │
│  └─────────┘  └─────────┘     dashboard  │
│                                            │
│  Acceso rápido a mensajería de cada curso │
└───────────────────────────────────────────┘
```

**Elementos**:
- Título "Botón Mensaje Moodle" arriba
- Simulación de dashboard con botones visibles
- Texto descriptivo abajo
- Flecha o highlight mostrando el botón

---

## 🛠️ Herramientas recomendadas

### 1. **Canva** (Más fácil, recomendado)

**Paso a paso**:
1. Ve a https://www.canva.com/
2. Crea cuenta gratis
3. Busca "App Icon" en plantillas
4. Elige una plantilla azul/blanca
5. **Personaliza**:
   - Cambia el símbolo a mensaje/sobre
   - Cambia colores a `#0066cc` (azul) y blanco
   - Elimina texto
6. **Descarga** como PNG en cada tamaño:
   - Archivo → Descargar → PNG
   - Tamaño personalizado: 16×16, 48×48, 128×128

**Plantillas recomendadas en Canva**:
- Busca: "messaging app icon"
- Busca: "chat app icon"
- Busca: "email app icon"

---

### 2. **Figma** (Más profesional)

1. Ve a https://www.figma.com/
2. Crea cuenta gratis
3. Nuevo archivo → Frame de 128×128
4. Dibuja:
   - Círculo o cuadrado redondeado (fondo)
   - Color de relleno: `#0066cc`
   - Burbuja de mensaje encima (blanca)
5. Exportar como PNG en cada tamaño

**Plugins útiles de Figma**:
- "Iconify" - Miles de iconos gratis
- "Unsplash" - Imágenes gratis (para el banner)

---

### 3. **Contratar diseñador** (Recomendado si quieres algo muy profesional)

**Fiverr** (5-20 USD):
1. Ve a https://www.fiverr.com/
2. Busca "chrome extension icon"
3. Filtra por:
   - Precio: $5-$20
   - Valoración: 4.5+ estrellas
4. **Brief para el diseñador**:

```
Necesito un icono para una extensión de Chrome de mensajería educativa.

Tamaños: 16x16, 48x48, 128x128 px (PNG)
Opcional: Banner 440x280 px

Concepto:
- Icono de burbuja de mensaje o sobre de correo
- Colores: Azul (#0066cc) y blanco
- Estilo: Flat design, moderno, limpio, profesional
- Propósito: Extensión que añade un botón de mensaje en cursos de Moodle

Entregables:
- icon16.png
- icon48.png
- icon128.png
- (Opcional) promo_440x280.png
- Archivos fuente (AI, SVG, Figma)

Plazo: 2-3 días
```

---

### 4. **IA generativa** (Experimental, puede no salir bien)

Si quieres intentar con IA:
- **Midjourney** (requiere suscripción)
- **DALL-E** (requiere créditos)
- **Stable Diffusion** (gratis pero técnico)

**Prompt recomendado**:
```
Professional app icon for Chrome extension, 128x128px,
flat design, blue messaging bubble symbol, white background,
modern, clean, minimalist, educational theme, #0066cc blue color
```

⚠️ **Problema**: Las IA pueden no dar el tamaño exacto, tendrás que redimensionar.

---

## ✅ Checklist de iconos terminados

Antes de usar los iconos, verifica:

- [ ] **Tamaños correctos**: 16×16, 48×48, 128×128 px
- [ ] **Formato PNG** con fondo transparente o blanco
- [ ] **Colores consistentes** en los 3 tamaños
- [ ] **Legibilidad**: El icono de 16px se ve claro
- [ ] **Estilo coherente**: Los 3 iconos parecen de la misma familia
- [ ] **Profesional**: No parece hecho en Paint

---

## 📝 Ejemplo de diseño simple (ASCII art)

```
=== ICON 16×16 ===
┌──────────────┐
│ ▓▓           │
│ ▓▓▓▓         │   ← Burbuja simple
│ ▓▓▓▓▓        │      azul (#0066cc)
│ ▓▓▓▓         │
│ ▓▓           │
└──────────────┘

=== ICON 48×48 ===
┌────────────────────────┐
│                        │
│   ┌──────────┐         │
│   │  ┌─────┐ │         │   ← Burbuja con
│   │  │ ▓▓▓ │ │         │      borde redondeado
│   │  └─────┘ │         │      fondo blanco
│   └──────────┘         │      símbolo azul
│                        │
└────────────────────────┘

=== ICON 128×128 ===
┌────────────────────────────────┐
│                                │
│        ┌────────────┐          │
│        │            │          │
│        │  ┌──────┐  │          │  ← Diseño más
│        │  │ ▓▓▓▓ │  │          │     elaborado
│        │  │ ▓▓▓▓ │  │          │     con sombra
│        │  │ ▓▓▓  │  │          │     degradado
│        │  └──────┘  │          │
│        │      ▼     │          │
│        └────────────┘          │
│                                │
└────────────────────────────────┘
```

---

## 🎯 Una vez tengas los iconos

1. **Guárdalos** en `/assets/` con estos nombres exactos:
   ```
   icon16.png
   icon48.png
   icon128.png
   ```

2. **Reemplaza** los iconos actuales (que son básicos)

3. **Recarga** la extensión en Chrome para ver cómo quedan

4. **Continúa** con el despliegue siguiendo `DEPLOYMENT.md`

---

¿Necesitas ayuda con alguna herramienta específica? 🎨
