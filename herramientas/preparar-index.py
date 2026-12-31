import sys, re
s = open(sys.argv[1], encoding='utf-8').read()
# Cada armado de la demo lleva su propia marca, así el navegador baja siempre la última.
import time
marca = time.strftime('d%Y%m%d%H%M%S')
s = re.sub(r'(20\d{6}-\d{3})', lambda m: m.group(1) + '-' + marca, s)
s = s.replace('<title>SeniorFlow</title>', '<title>SeniorFlow · Demo</title>')
s = s.replace('content="SeniorFlow - control diario', 'content="Demo de SeniorFlow - control diario')
aislar = """<head>
  <script>
    // La demo comparte dirección con el sistema real (conexion354-source.github.io).
    // Esto la aísla: no toca la memoria, la caché ni la app instalada del sistema real.
    (function () {
      var PREFIJO = 'sfdemo:';
      var base = new URL('./', location.href).href;
      try {
        var P = Storage.prototype, g = P.getItem, st = P.setItem, rm = P.removeItem;
        var k = function (self, c) { c = String(c); return (self === window.localStorage && c.indexOf('seniorflow-demo') !== 0 && c.indexOf(PREFIJO) !== 0) ? PREFIJO + c : c; };
        P.getItem = function (c) { return g.call(this, k(this, c)); };
        P.setItem = function (c, v) { return st.call(this, k(this, c), v); };
        P.removeItem = function (c) { return rm.call(this, k(this, c)); };
      } catch (e) { /* noop */ }
      try {
        if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
          var gr = navigator.serviceWorker.getRegistrations.bind(navigator.serviceWorker);
          navigator.serviceWorker.getRegistrations = function () { return gr().then(function (l) { return l.filter(function (r) { return String(r.scope).indexOf(base) === 0; }); }); };
        }
        if (window.caches) {
          var ck = caches.keys.bind(caches);
          caches.keys = function () { return ck().then(function (l) { return l.filter(function (n) { return n.indexOf('sfdemo-') === 0; }); }); };
        }
      } catch (e) { /* noop */ }
    })();
  </script>"""
s = s.replace('<head>', aislar, 1)
banner = '''
  <!-- Aviso de demo -->
  <style>
    #sf-demo-aviso { position: fixed; left: 50%; bottom: 10px; transform: translateX(-50%); z-index: 2147483000; display: flex; align-items: center; gap: 10px;
      padding: 6px 8px 6px 14px; border-radius: 8px; background: rgba(32,32,32,.92); color: #fff; white-space: nowrap; font: 12.5px/1.3 "Segoe UI Variable Text","Segoe UI",system-ui,sans-serif;
      box-shadow: 0 8px 24px rgba(0,0,0,.18); }
    #sf-demo-aviso b { font-weight: 600; }
    #sf-demo-aviso button { height: 26px; padding: 0 10px; border: 1px solid rgba(255,255,255,.25); border-radius: 4px; background: rgba(255,255,255,.08); color: #fff; font: inherit; cursor: pointer; }
    #sf-demo-aviso button:hover { background: rgba(255,255,255,.16); }
    #sf-demo-aviso .x { border: 0; background: transparent; padding: 0 6px; }
    @media print { #sf-demo-aviso { display: none; } }
    @media (max-width: 700px) { #sf-demo-aviso { top: 4px; bottom: auto; padding: 3px 4px 3px 10px; font-size: 11px; gap: 6px; max-width: calc(100vw - 16px); } #sf-demo-aviso button { height: 22px; padding: 0 7px; } #sf-demo-aviso .x { padding: 0 4px; } }
  </style>
  <div id="sf-demo-aviso" role="status">
    <span><b>Demo</b> · versión __VERSION__ · usuario <b>demo</b> · contraseña <b>demo</b></span>
    <button type="button" onclick="if(confirm('Se borran las ventas y cambios de prueba y vuelven los datos de ejemplo.')){if(window.__sfDemoReiniciar){window.__sfDemoReiniciar()}else{localStorage.removeItem('seniorflow-demo-db-v4');location.reload()}}">Reiniciar datos</button>
    <button type="button" class="x" aria-label="Ocultar" onclick="this.parentNode.remove()">✕</button>
  </div>
  <!-- Publicación SeniorFlowDemo -->
  <script>
    // Si GitHub Pages o el navegador muestran una versión vieja, salta a la nueva.
    (function () {
      var actual = '__MARCA__';
      fetch('version-demo.txt?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
        var nueva = (t || '').trim();
        if (nueva && nueva !== actual && sessionStorage.getItem('sf-demo-salto') !== nueva) {
          sessionStorage.setItem('sf-demo-salto', nueva);
          location.replace(location.pathname + '?v=' + nueva);
        }
      }).catch(function () {});
    })();
  </script>
</body>'''
s = s.replace('</body>', banner, 1)
s = s.replace('__MARCA__', marca).replace('__VERSION__', time.strftime('%d/%m %H:%M', time.gmtime(time.time() - 3 * 3600)))
open(sys.argv[2], 'w', encoding='utf-8').write(s)
import os
open(os.path.join(os.path.dirname(sys.argv[2]), 'version-demo.txt'), 'w').write(marca + '\n')
