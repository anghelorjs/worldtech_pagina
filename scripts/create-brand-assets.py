"""Generate the social card and touch icon from simple vector primitives.

Optional regeneration helper; Pillow is not needed to run or build the site.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
FONT = Path('C:/Windows/Fonts')


def font(size: int, bold: bool = False):
    return ImageFont.truetype(str(FONT / ('arialbd.ttf' if bold else 'arial.ttf')), size)


image = Image.new('RGB', (1200, 630), '#0a1215')
draw = ImageDraw.Draw(image)
for x in range(0, 1200, 60):
    draw.line((x, 0, x, 630), fill='#14272a')
for y in range(0, 630, 60):
    draw.line((0, y, 1200, y), fill='#14272a')
draw.rounded_rectangle((62, 58, 1138, 572), radius=24, fill='#101c1f', outline='#293c3d', width=2)
draw.text((108, 103), 'WORLD TECH / BOLIVIA', font=font(22, True), fill='#61e3c1')
draw.text((103, 175), 'Tu próximo paso.', font=font(70, True), fill='#ecf4f1')
draw.text((103, 258), 'Nuestra tecnología.', font=font(70, True), fill='#61e3c1')
draw.text((108, 384), 'Software  /  Informática forense', font=font(27), fill='#a0b5b0')
draw.text((108, 426), 'Recuperación de datos  /  Servicio técnico', font=font(27), fill='#a0b5b0')
draw.text((108, 517), 'TECHNOLOGICAL WORLD BOLIVIA', font=font(17), fill='#a0b5b0')
image.save(PUBLIC / 'og-cover.png', optimize=True)

icon = Image.new('RGB', (180, 180), '#0a1215')
draw = ImageDraw.Draw(icon)
draw.line([(22, 54), (43, 126), (66, 61), (90, 126), (112, 54)], fill='#61e3c1', width=9, joint='curve')
draw.line([(106, 54), (156, 54)], fill='#61e3c1', width=9)
draw.line([(132, 54), (132, 126)], fill='#61e3c1', width=9)
icon.save(PUBLIC / 'apple-touch-icon.png', optimize=True)
print('Generated public/og-cover.png and public/apple-touch-icon.png')
