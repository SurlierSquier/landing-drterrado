"""Convierte dist/index.html (Astro) en los tableros del lienzo Claude Design.

Genera Terrado-Origen.dc.html, Terrado-Origen-Movil.dc.html y Terrado-Origen-Movil-completa.dc.html
para publicarlos en la carpeta project/ del lienzo «Rediseño de marca · Origen».

uso:
  npm run build
  python3 -I scripts/site2dc.py dist <carpeta_salida> <alto_escritorio> <alto_movil_completa>

Los altos son los de la página a 1440 px y a 390 px de ancho (document.documentElement.scrollHeight);
en escritorio suma ~200 px, porque en el lienzo el hero llega a su alto máximo (1100 px).
Las imágenes se sustituyen por los blobs ya subidos al lienzo (BLOBS): si cambia una foto,
súbela al lienzo y actualiza aquí su id.
"""
import re, sys, pathlib

dist, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
alto_desk, alto_movil = int(sys.argv[3]), int(sys.argv[4])
BG = '#f8fafd'
BLOBS = {
    'retrato-dr-terrado': '/_blob/f25ccec0077b60385f0d5ed75f262a41',
    'igenomix-consejo-genetico': '/_blob/70682028aaaea15ceb9c5f7f5503fbb5',
    'eshre-40-annual-meeting': '/_blob/4aa6dd4c117e8d12f6fe187175ea5c7a',
    'congreso-poster': '/_blob/368a9b2be5ac0901e90f8ebe1601c766',
}
FONTS = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800'
         '&amp;family=Inter:wght@400;500;600;700&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap">')

html = (dist / 'index.html').read_text()

# --- CSS: hojas enlazadas + estilos en línea, sin @font-face y con los nombres de Google Fonts
css = []
for href in re.findall(r'<link rel="stylesheet" href="([^"]+)"', html):
    css.append((dist / href.lstrip('/')).read_text())
css += re.findall(r'<style>(.*?)</style>', html, flags=re.S)
css = '\n'.join(css)
css = re.sub(r'@font-face\s*\{[^}]*\}', '', css)
css = css.replace('"Bricolage Grotesque Variable"', '"Bricolage Grotesque"').replace('"Inter Variable"', '"Inter"')
css = 'body{margin:0}\n' + css.strip()

# --- Cuerpo: sin scripts y con las imágenes apuntando a los blobs del lienzo
body = re.search(r'<body[^>]*>(.*)</body>', html, flags=re.S).group(1)
body = re.sub(r'<script\b.*?</script>', '', body, flags=re.S)

def blob_for(src):
    for k, v in BLOBS.items():
        if k in src:
            return v
    raise SystemExit(f'imagen sin blob: {src}')

def picture(m):
    img = re.search(r'<img\b[^>]*>', m.group(0)).group(0)
    src = re.search(r'\bsrc="([^"]+)"', img).group(1)
    attrs = re.sub(r'\s(src|srcset|sizes|width|height|loading|decoding|fetchpriority)="[^"]*"', '', img[4:-1])
    return f'<img src="{blob_for(src)}"{attrs}>'

body = re.sub(r'<picture\b.*?</picture>', picture, body, flags=re.S)
body = re.sub(r'<img\b(?![^>]*_blob)[^>]*>', lambda m: picture(m), body)  # <img> sueltos
body = body.strip()

def board(title, shell, inner, props, logic='return {};', viewport=False):
    vp = '<meta name="viewport" content="width=device-width, initial-scale=1">\n' if viewport else ''
    return f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
{vp}<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS}
<style>
{css}
</style>
</helmet>
<div style="{shell}">
{inner}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{props}'>
class Component extends DCLogic {{
  renderVals() {{ {logic} }}
}}
</script>
</body>
</html>
'''

out.mkdir(parents=True, exist_ok=True)
(out / 'Terrado-Origen.dc.html').write_text(board(
    'Dr. Terrado · Origen día (igual que la web)', f'width: 100%; background: {BG};', body,
    '{"$preview":{"width":1440,"height":%d}}' % alto_desk))

movil = re.sub(r'class="sticky-cta is-hidden"', 'class="{{ barClass }}"', body, count=1)
assert movil != body
(out / 'Terrado-Origen-Movil.dc.html').write_text(board(
    'Dr. Terrado · Origen día · Móvil (igual que la web)', '{{ shellStyle }}', movil,
    '{"full":{"editor":"boolean","default":false},"$preview":{"width":390,"height":844}}',
    "const full = this.props.full ?? false; return { shellStyle: full ? 'width: 390px; background: %s;' : 'width: 390px; height: 844px; overflow-y: auto; background: %s;', barClass: full ? 'sticky-cta is-hidden' : 'sticky-cta' };" % (BG, BG)))

(out / 'Terrado-Origen-Movil-completa.dc.html').write_text(board(
    'Dr. Terrado · Origen día · Móvil, página completa (igual que la web)', f'width: 390px; background: {BG};', body,
    '{"$preview":{"width":390,"height":%d}}' % alto_movil, viewport=True))
print('ok', len(css), len(body))
