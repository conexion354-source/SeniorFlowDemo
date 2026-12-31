#!/usr/bin/env bash
# Arma la demo a partir del código de SeniorFlow.
# Uso: bash herramientas/construir-demo.sh /ruta/a/SeniorFlow [rama]
# Toma el código de la rama indicada (por defecto modo-sucursales), sin
# importar qué rama esté abierta en la carpeta de SeniorFlow.
set -euo pipefail
DEMO="$(cd "$(dirname "$0")/.." && pwd)"
ORIGEN="${1:-$DEMO/../conexion354-source/seniorflow}"
ORIGEN="$(cd "$ORIGEN" && pwd)"
TMP="$DEMO/herramientas/.build"
rm -rf "$TMP"; mkdir -p "$TMP"
RAMA="${2:-modo-sucursales}"
for f in app.source.jsx select-sf.jsx CompraExcelModal.jsx compra-importacion.js compra-precios.js venta-precios.mjs package.json package-lock.json sf-fluent.css tailwind-sf.css index.html; do
  git -C "$ORIGEN" show "$RAMA:$f" > "$TMP/$f" 2>/dev/null || rm -f "$TMP/$f"
done
# En la pantalla de ingreso se ve también la versión de la demo.
VERSION_DEMO="$(TZ=America/Argentina/Cordoba date '+%d/%m %H:%M')"
python3 - "$TMP/app.source.jsx" "$VERSION_DEMO" <<'PY'
import sys
p, v = sys.argv[1], sys.argv[2]
s = open(p, encoding='utf-8').read()
s = s.replace('<small>Versión {ACTUALIZACIONES_SISTEMA[0].version}</small>', '<small>Versión {ACTUALIZACIONES_SISTEMA[0].version} · demo ' + v + '</small>')
open(p, 'w', encoding='utf-8').write(s)
PY
cp "$DEMO/herramientas/company-runtime-config.js" "$DEMO/herramientas/firebase-config.js" "$TMP/"
(cd "$TMP" && npm ci --silent --no-audit --no-fund >/dev/null 2>&1 || npm install --silent --no-audit --no-fund >/dev/null)
M="$DEMO/herramientas/mock"
(cd "$TMP" && npx --yes esbuild@0.28.1 app.source.jsx --bundle --format=esm --target=es2020 --minify \
  '--define:process.env.NODE_ENV="production"' \
  --alias:firebase/app="$M/app.js" --alias:firebase/auth="$M/auth.js" \
  --alias:firebase/firestore="$M/fs.js" --alias:firebase/storage="$M/storage.js" \
  --outfile="$DEMO/app.js" --log-level=error)
cp "$TMP/sf-fluent.css" "$TMP/tailwind-sf.css" "$DEMO/"
cp "$ORIGEN/manifest.json" "$ORIGEN/manifest-movil.json" "$DEMO/"
# Nombre e identidad propios: así no se confunde con la app instalada del sistema real.
python3 - "$DEMO/manifest.json" "$DEMO/manifest-movil.json" <<'PY'
import json, sys
for ruta in sys.argv[1:]:
    m = json.load(open(ruta, encoding='utf-8'))
    m['id'] = './?demo=1'
    m['name'] = 'SeniorFlow Demo'
    m['short_name'] = 'SF Demo'
    m['description'] = 'Demo de SeniorFlow (datos de prueba)'
    m.pop('shortcuts', None)
    json.dump(m, open(ruta, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
PY
mkdir -p "$DEMO/icons" "$DEMO/assets"
cp "$ORIGEN"/icons/icon-*.png "$DEMO/icons/"; cp "$ORIGEN"/assets/* "$DEMO/assets/"
[ -f "$ORIGEN/oferta-template-base.jpg" ] && cp "$ORIGEN/oferta-template-base.jpg" "$DEMO/"
python3 "$DEMO/herramientas/preparar-index.py" "$TMP/index.html" "$DEMO/index.html"
cp "$DEMO/herramientas/sw-demo.js" "$DEMO/sw.js"
rm -rf "$TMP"
echo "Demo armada en $DEMO (rama $RAMA)"
