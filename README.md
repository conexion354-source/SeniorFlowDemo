# SeniorFlow · Demo

Versión de demostración de SeniorFlow para mostrar el sistema a posibles clientes.

- **Usuario:** `demo` · **Contraseña:** `demo` (administrador: ve todas las sucursales)
- Vendedores: `vendedor` / `vendedor` (Sucursal Centro), `norte` / `norte` (Sucursal Norte) y `distri` / `distri` (Distribuidora: vende con el stock del depósito y precios mayoristas)
- Viene con el **Modo Sucursales** encendido: depósito central, Sucursal Centro y Sucursal Norte, cada una con su caja y su stock, y transferencias entre ellas. Se apaga en Ajustes → Sucursales.
- Trae un comercio general inventado: 32 productos, 6 clientes, 6 proveedores y dos semanas de ventas, cierres de caja, gastos y pagos.
- No usa Firebase ni ningún servidor: todo lo que se carga queda **solo en el navegador** de quien la abre. Nadie ve los datos de otro.
- El botón **«Reiniciar datos»** del aviso de abajo borra lo cargado y vuelve a los datos de ejemplo.
- La facturación electrónica (ARCA) no funciona en la demo: se vende con remitos.

## Publicarla con GitHub Pages

1. Subí esta carpeta a un repositorio.
2. En el repositorio: **Settings → Pages → Branch: main / (root) → Save**.
3. En un par de minutos queda en `https://<usuario>.github.io/<repositorio>/`.

## Actualizarla con la última versión de SeniorFlow

```bash
bash herramientas/construir-demo.sh /ruta/a/SeniorFlow
```

Toma el código de SeniorFlow, lo arma sin Firebase y deja `app.js`, `index.html` y los estilos listos en esta carpeta.
Los datos de ejemplo están en `herramientas/datos-demo.js`.
