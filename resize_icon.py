"""
Script para redimensionar el icono base a los tamaños necesarios
Requiere: pip install Pillow
Uso: python resize_icon.py
"""

from PIL import Image
import os

# Ruta de la imagen original (ajusta el nombre si es diferente)
input_image = "icon_base.png"  # Cambia esto al nombre de tu imagen

# Tamaños necesarios
sizes = {
    'icon16.png': (16, 16),
    'icon48.png': (48, 48),
    'icon128.png': (128, 128)
}

# Carpeta de salida
output_dir = 'assets'

# Crear carpeta si no existe
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

try:
    # Cargar imagen original
    img = Image.open(input_image)
    print(f"✅ Imagen cargada: {input_image}")
    print(f"   Tamaño original: {img.size}")
    
    # Redimensionar a cada tamaño
    for filename, size in sizes.items():
        # Usar LANCZOS para mejor calidad al redimensionar
        resized = img.resize(size, Image.Resampling.LANCZOS)
        
        # Guardar en assets
        output_path = os.path.join(output_dir, filename)
        resized.save(output_path, 'PNG')
        
        print(f"✅ Creado: {output_path} ({size[0]}x{size[1]})")
    
    print("\n🎉 ¡Iconos generados correctamente en /assets/!\n")
    
except FileNotFoundError:
    print(f"❌ Error: No se encontró el archivo '{input_image}'")
    print("\nAsegúrate de:")
    print("1. Guardar tu imagen como 'icon_base.png' en esta carpeta")
    print("2. O cambiar el nombre en la línea 10 del script")
    
except Exception as e:
    print(f"❌ Error: {e}")
