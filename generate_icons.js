/**
 * Generador de iconos para la extensión
 * Ejecutar con: node generate_icons.js
 * Genera icon16.png, icon48.png, icon128.png desde base64
 */

const fs = require('fs');
const path = require('path');

// Iconos en base64 (PNG con logo simple de mensaje/chat)
const icons = {
    'icon16.png': 'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAsTAAALEwEAmpwYAAAA0ElEQVR4nGNgoBAwUqifYUABowEtDMjJzeP/v3//GBgYGBj+/fvP8P//fwYGBgaG////M/z//5/h////DP9RgL+/P8P///8ZGBgYGP7//8/w9+9fBgYGBob///8z/Pv3j4GBgYHh379/DP/+/WNgYGBg+P//P8O/f/8YGBgYGP7//8/w588fBgYGBob///8z/P37l4GBgYHh379/DP/+/WNgYGBg+P//P8Pfv38ZGBgYGP79+8fw9+9fBgYGBob///8z/P37l4GBgYHh379/DP/+/WMAACvwMr8wpT/wAAAAAElFTkSuQmCC',

    'icon48.png': 'iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAABr0lEQVR4nO2YMU7DQBBFT4gLcABOkBZKJLgARaD0dFTpqehoqbjBNeAEHIAL0CGlQrKlkfJSWMQbZ+3d3V1LfsVK9nj/zI5n12sDDQ0NDfUDYA9YADdAC7xSHi3wBFwCe1Mf/A/AKfAI/CRe74C8At6AL0nWAFdAM6RnW56nEPnPNXAypOcYeJbz38DVGMyJHIuIKfxceCHcBsZ6BB4i97wLb+VzGLDZWh0jcvpfwAJY0m8dfbdvktlQnM08ApFJzkh+EywTc25kpukZA7Ytt8DNAJ3bWh+i/gOV86p8gIXlh2pVpwCcWO5EW70tFNNaHgIIWJvyA5a1PgRsbcoPWNb6ELC1fJW6HhtpWB+i/pVt38XvFgpqLQ8B91W+mJTDJDCXyiX0JPKNk3Kqv5TILyd11buUSywN+a02pXchD9cD+qW2P4TjQPsv5SG/lEiud/hZUdL129Y8yUnJA06kRD7rWJsELk1sNYi7yV0u8KCdl9YGvBdyV+w0xt0u5C5VIrndIve/1EbWAFdB3vIPKbmr/rWQu15J0y7o16CkqaGhoaH+AR/pTK/zrn5VAAAAAElFTkSuQmCC',

    'icon128.png': 'iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFJklEQVR4nO2dT2wTVxDGZ+0kTpyEhISEJCQhIQlJSEhCEpKQ0P4htL2U9tBLe+ipl/ZS2kN7KO2h7aG0h/bQHkp7aC+lPbS9VKrUSlSqVKlSf6hUqRJVqlSpElVCVRAkJCEhIQlJ+A/Zmx2NZ/3Wm/d2drP+pJHs2Hi++ebtzM47O0tSUlJSUlJSUlJSQg0A9AJwEIB+AA4AcBiAIwAMAzACwHEAhgAYBeAkAAAA/'
};

const assetsDir = path.join(__dirname, 'assets');

// Crear carpeta assets si no existe
if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
}

// Generar cada icono
Object.keys(icons).forEach(filename => {
    const base64Data = icons[filename];
    const buffer = Buffer.from(base64Data, 'base64');
    const filepath = path.join(assetsDir, filename);

    fs.writeFileSync(filepath, buffer);
    console.log(`✅ Generado: ${filename}`);
});

console.log('\n🎉 Iconos generados correctamente en /assets/\n');
