// Datos de ejemplo de la demo: un comercio general inventado.
// Las fechas se calculan al abrir la demo, así siempre parecen recientes.
const P = [
  // categoria, marca, descripcion, costo, precio, stock, minimo, proveedor, unidad
  ['Almacén', 'Playadito', 'Yerba mate Playadito 1 kg', 3100, 4590, 48, 12, 'Distribuidora Norte', 'unid'],
  ['Almacén', 'La Virginia', 'Café molido La Virginia 500 g', 4200, 6290, 20, 6, 'Distribuidora Norte', 'unid'],
  ['Almacén', 'Ledesma', 'Azúcar Ledesma 1 kg', 980, 1450, 60, 15, 'Distribuidora Norte', 'unid'],
  ['Almacén', 'Matarazzo', 'Fideos tirabuzón Matarazzo 500 g', 890, 1320, 72, 20, 'Distribuidora Norte', 'unid'],
  ['Almacén', 'Natura', 'Aceite de girasol Natura 1,5 L', 2900, 4290, 30, 8, 'Distribuidora Norte', 'unid'],
  ['Almacén', 'Gallo', 'Arroz largo fino Gallo 1 kg', 1250, 1890, 40, 10, 'Distribuidora Norte', 'unid'],
  ['Almacén', 'Granel', 'Pan rallado suelto', 2200, 3400, 25.5, 5, 'Distribuidora Norte', 'kg'],
  ['Almacén', 'Granel', 'Queso cremoso', 7800, 11900, 12.35, 3, 'Lácteos del Sur', 'kg'],
  ['Bebidas', 'Coca-Cola', 'Gaseosa Coca-Cola 2,25 L', 2300, 3490, 36, 12, 'Bebidas Litoral', 'unid'],
  ['Bebidas', 'Villavicencio', 'Agua mineral Villavicencio 2 L', 950, 1490, 48, 12, 'Bebidas Litoral', 'unid'],
  ['Bebidas', 'Quilmes', 'Cerveza Quilmes lata 473 ml', 1100, 1690, 96, 24, 'Bebidas Litoral', 'unid'],
  ['Bebidas', 'Baggio', 'Jugo Baggio naranja 1 L', 820, 1250, 4, 10, 'Bebidas Litoral', 'unid'],
  ['Limpieza', 'Ayudín', 'Lavandina Ayudín 2 L', 1400, 2150, 28, 8, 'Higiene Total', 'unid'],
  ['Limpieza', 'Magistral', 'Detergente Magistral 750 ml', 2100, 3190, 22, 6, 'Higiene Total', 'unid'],
  ['Limpieza', 'Skip', 'Jabón líquido Skip 3 L', 9800, 14500, 10, 4, 'Higiene Total', 'unid'],
  ['Limpieza', 'Elite', 'Papel higiénico Elite x4 30 m', 2400, 3590, 3, 8, 'Higiene Total', 'unid'],
  ['Limpieza', 'Virulana', 'Esponja Virulana x3', 1100, 1690, 18, 6, 'Higiene Total', 'unid'],
  ['Ferretería', 'Stanley', 'Martillo galponero Stanley 16 oz', 14500, 21900, 6, 2, 'Ferretería Central', 'unid'],
  ['Ferretería', 'Bahco', 'Juego de destornilladores x6', 11200, 16900, 8, 2, 'Ferretería Central', 'unid'],
  ['Ferretería', 'Tacsa', 'Cinta aisladora 20 m negra', 900, 1390, 40, 10, 'Ferretería Central', 'unid'],
  ['Ferretería', 'Fischer', 'Tarugos Fischer 8 mm x50', 3300, 4990, 15, 5, 'Ferretería Central', 'unid'],
  ['Ferretería', 'Kalop', 'Cable unipolar 2,5 mm', 650, 990, 180, 50, 'Ferretería Central', 'm'],
  ['Ferretería', 'Sinteplast', 'Pintura látex interior blanco 4 L', 21000, 31500, 7, 2, 'Ferretería Central', 'unid'],
  ['Electro', 'Philips', 'Lámpara LED Philips 12 W luz fría', 1900, 2890, 50, 12, 'Electro Mayorista', 'unid'],
  ['Electro', 'Kalop', 'Zapatilla 5 tomas con interruptor', 5600, 8490, 12, 4, 'Electro Mayorista', 'unid'],
  ['Electro', 'Energizer', 'Pilas AA Energizer x4', 3800, 5790, 30, 8, 'Electro Mayorista', 'unid'],
  ['Electro', 'Liliana', 'Ventilador de pie Liliana 20"', 52000, 78900, 4, 1, 'Electro Mayorista', 'unid'],
  ['Electro', 'Atma', 'Pava eléctrica Atma 1,7 L', 24500, 36900, 5, 2, 'Electro Mayorista', 'unid'],
  ['Librería', 'Rivadavia', 'Cuaderno Rivadavia tapa dura 50 h', 3900, 5900, 25, 6, 'Distribuidora Norte', 'unid'],
  ['Librería', 'Bic', 'Birome Bic cristal azul x10', 4100, 6200, 14, 4, 'Distribuidora Norte', 'unid'],
  ['Perfumería', 'Colgate', 'Pasta dental Colgate 90 g', 1500, 2290, 32, 8, 'Higiene Total', 'unid'],
  ['Perfumería', 'Sedal', 'Shampoo Sedal 340 ml', 2700, 4090, 18, 6, 'Higiene Total', 'unid']
];
const PROVEEDORES = ['Distribuidora Norte', 'Bebidas Litoral', 'Higiene Total', 'Ferretería Central', 'Electro Mayorista', 'Lácteos del Sur'];
const CLIENTES = [
  ['Consumidor final', '', 'consumidor_final', ''],
  ['Laura Gómez', '3624112233', 'consumidor_final', '27301234561'],
  ['Kiosco El Paso', '3624556677', 'monotributo', '20287654329'],
  ['Constructora Del Litoral SRL', '3624889900', 'responsable_inscripto', '30712345674'],
  ['Martín Sosa', '3624001122', 'consumidor_final', '20334455661'],
  ['Escuela N° 12', '3624334455', 'exento', '30654321987'],
  ['Almacén Don Pedro', '3624667788', 'monotributo', '20251112223']
];


// Historial inventado de las últimas dos semanas, siempre igual (semilla fija).
const crearHistorial = (productos, clientes, apertura, ahora) => {
  let semilla = 7;
  const azar = () => { semilla = (semilla * 16807) % 2147483647; return (semilla - 1) / 2147483646; };
  const elegir = (lista) => lista[Math.floor(azar() * lista.length)];
  const ids = Object.keys(productos);
  const movimientos = {}; const historial = {};
  let nMov = 0; let nRemito = 0; let nFactura = 0;
  const cc = ['demo-c3', 'demo-c4'];
  const mayoristas = ['demo-c3', 'demo-c4', 'demo-c7'];
  const precioMayor = (p) => Math.round(p * 0.85 / 10) * 10;
  const nuevoId = () => `demo-m${String(++nMov).padStart(4, '0')}`;
  const venta = (fecha, metodo, clienteId = '', mayorista = false) => {
    const cant = (mayorista ? 2 : 1) + Math.floor(azar() * 3);
    const items = [];
    for (let i = 0; i < cant; i += 1) {
      const id = elegir(ids); const pr = productos[id];
      const cantidad = pr.unidad === 'kg' ? Math.round((0.25 + azar() * 1.5) * 1000) / 1000 : (pr.unidad === 'm' ? 5 + Math.floor(azar() * 20) : 1 + Math.floor(azar() * 3));
      const bulto = mayorista && pr.unidadesPorCompra > 1 && azar() < 0.7;
      const precioU = mayorista ? precioMayor(pr.precio) : pr.precio;
      items.push({ id: `it-${nMov}-${i}`, productoId: id, codigo: pr.codigo, descripcion: pr.descripcion, cantidad: bulto ? 1 + Math.floor(azar() * 4) : cantidad, unidad: bulto ? pr.unidadCompra : pr.unidad, precio: bulto ? precioU * pr.unidadesPorCompra : precioU, ...(bulto ? { presentacion: { nombre: pr.unidadCompra, unidades: pr.unidadesPorCompra } } : {}), ...(mayorista ? { listaPrecios: 'lst-mayor' } : {}), descuento: 0, imagen: '', logoMarca: '', marca: pr.marca, iva: '21', esItemServicio: false, componentesServicio: [], precioProductos: 0, manoObraPesos: 0, costoUnitarioComision: pr.costo });
    }
    const total = Math.round(items.reduce((a, it) => a + it.precio * it.cantidad, 0));
    const esFactura = false; // Sin ARCA en la demo: el historial son remitos.
    const tipoComprobante = esFactura ? (clienteId === 'demo-c4' ? 'factura_a' : 'factura_b') : 'remito_x';
    const numero = esFactura ? `00003-${String(++nFactura).padStart(8, '0')}` : String(++nRemito).padStart(6, '0');
    const cli = clienteId ? clientes[clienteId] : null;
    const etiqueta = tipoComprobante === 'remito_x' ? 'Remito X' : (tipoComprobante === 'factura_a' ? 'Factura A' : 'Factura B');
    const det = { origen: 'punto_venta', clienteId, cliente: cli ? cli.nombre : 'Consumidor Final', whatsapp: cli ? cli.whatsapp : '', tipoComprobante, numeroComprobante: numero,
      fechaComprobante: fecha.toISOString().slice(0, 10), stockFaltante: {}, notas: '', totalAntesRedondeo: total, ajusteRedondeo: 0, items,
      fechaVencimientoCuentaCorriente: metodo === 'cuenta_corriente' ? new Date(fecha.getTime() + 30 * 86400000).toISOString().slice(0, 10) : '' };
    if (metodo === 'efectivo') { det.efectivoRecibido = Math.ceil(total / 1000) * 1000; det.vuelto = det.efectivoRecibido - total; }
    if (metodo === 'transferencia') det.aliasTransferencia = 'comercio.demo';
    if (metodo === 'tarjeta_credito') { const plan = elegir([['plan-1', '1 pago', 1], ['plan-3', '3 cuotas', 3], ['plan-6', '6 cuotas', 6]]); Object.assign(det, { tarjetaPlanId: plan[0], tarjetaPlanNombre: plan[1], tarjetaCuotas: plan[2], tarjetaNombre: 'Visa / Master', tarjetaCupon: String(1000 + Math.floor(azar() * 8999)) }); }
    if (metodo === 'tarjeta_debito') Object.assign(det, { tarjetaPlanId: 'plan-deb', tarjetaPlanNombre: 'Débito', tarjetaCuotas: 1, tarjetaNombre: 'Débito', tarjetaCupon: String(1000 + Math.floor(azar() * 8999)) });
    if (azar() < 0.3) { det.vendedorId = 'demo-vend1'; det.vendedorNombre = 'Lucía Fernández'; det.comisionPorcentaje = 5; det.comisionMonto = Math.round(items.reduce((a, it) => a + (it.precio - it.costoUnitarioComision) * it.cantidad, 0) * 0.05); det.comisionCalculadaSobreGanancia = true; }
    const id = nuevoId();
    movimientos[id] = { tipo: 'venta', monto: total, descripcion: `${etiqueta} N° ${numero} - ${det.cliente}`, metodoPago: metodo, detallesPago: det, fecha: fecha.toISOString(), usuario: 'Administrador demo' };
    return movimientos[id];
  };
  const hora = (dia, h, m) => { const f = new Date(dia); f.setHours(h, m, Math.floor(azar() * 59), 0); return f; };
  const dias = [];
  for (let d = 14; d >= 1; d -= 1) { const dia = new Date(ahora); dia.setDate(dia.getDate() - d); if (dia.getDay() !== 0) dias.push(dia); }
  const fondos = { 'suc-centro': 20000, 'suc-norte': 15000, 'suc-distri': 30000 };
  let iCaja = 0;
  dias.forEach((dia, iDia) => ['suc-centro', 'suc-norte', 'suc-distri'].forEach((sucursalId) => {
    const ap = hora(dia, 8, 30); const ci = hora(dia, 20, 10);
    const delDia = [];
    let fondo = fondos[sucursalId];
    const esDistri = sucursalId === 'suc-distri';
    const nVentas = (sucursalId === 'suc-centro' ? 5 : 3) + Math.floor(azar() * (esDistri ? 3 : 5));
    for (let i = 0; i < nVentas; i += 1) {
      const r = azar();
      const metodo = r < 0.38 ? 'efectivo' : r < 0.62 ? 'transferencia' : r < 0.75 ? 'tarjeta_debito' : r < 0.88 ? 'tarjeta_credito' : 'cuenta_corriente';
      if (esDistri) {
        const metodoD = azar() < 0.6 ? 'cuenta_corriente' : (azar() < 0.5 ? 'transferencia' : 'efectivo');
        delDia.push(venta(hora(dia, 9 + Math.floor(i * 10 / nVentas), Math.floor(azar() * 59)), metodoD, elegir(mayoristas), true));
        continue;
      }
      delDia.push(venta(hora(dia, 9 + Math.floor(i * 10 / nVentas), Math.floor(azar() * 59)), metodo, metodo === 'cuenta_corriente' ? elegir(cc) : ''));
    }
    if (iDia % 3 === 1) { const id = nuevoId(); movimientos[id] = { tipo: 'gasto', monto: elegir([3500, 6200, 12000, 8900]), metodoPago: 'efectivo', categoria: elegir(['Limpieza', 'Librería', 'Viáticos', 'Mantenimiento']), descripcion: elegir(['Artículos de limpieza', 'Resmas de papel', 'Flete', 'Arreglo de persiana']), fecha: hora(dia, 12, 15).toISOString(), usuario: 'Administrador demo' }; delDia.push(movimientos[id]); }
    if (iDia % 4 === 2) { const id = nuevoId(); const prov = elegir(['Distribuidora Norte', 'Higiene Total', 'Electro Mayorista']); movimientos[id] = { tipo: 'gasto', monto: elegir([85000, 120000, 64000]), metodoPago: 'transferencia', categoria: 'Pago a proveedor', proveedor: prov, pagoProveedorId: `demo-pp${iDia}`, descripcion: `Pago a proveedor: ${prov}`, fecha: hora(dia, 16, 0).toISOString(), usuario: 'Administrador demo', detallesPago: { origen: 'pago_proveedor', proveedor: prov } }; delDia.push(movimientos[id]); }
    if (iDia % 5 === 3) { const cid = elegir(cc); const id = nuevoId(); movimientos[id] = { tipo: 'cobro', monto: elegir([25000, 40000, 18000]), metodoPago: 'transferencia', descripcion: `Cobro de cuenta corriente - ${clientes[cid].nombre}`, fecha: hora(dia, 17, 30).toISOString(), usuario: 'Administrador demo', detallesPago: { clienteId: cid, cliente: clientes[cid].nombre } }; delDia.push(movimientos[id]); }
    let entra = 0; let sale = 0; let retiro = 0;
    delDia.forEach((m) => { if (m.metodoPago !== 'efectivo') return; if (m.tipo === 'gasto') sale += m.monto; else entra += m.monto; });
    retiro = Math.floor(Math.max(0, fondo + entra - sale - 20000) / 1000) * 1000;
    if (retiro > 0) { const id = nuevoId(); movimientos[id] = { tipo: 'retiro_caja', monto: retiro, metodoPago: 'efectivo', descripcion: 'Retiro de caja', fecha: hora(dia, 19, 50).toISOString(), usuario: 'Administrador demo' }; delDia.push(movimientos[id]); }
    const esperado = fondo + entra - sale - retiro;
    const contado = iDia === 4 && sucursalId === 'suc-norte' ? esperado - 500 : esperado;
    delDia.forEach((m) => { m.sucursalId = sucursalId; });
    historial[`demo-h${++iCaja}`] = { sucursalId, aperturaFecha: ap.toISOString(), cierreFecha: ci.toISOString(), efectivoApertura: fondo, chequesApertura: 0, efectivoEsperado: esperado, efectivoCierre: contado, chequesCierre: 0, diferencia: contado - esperado, resumenTurno: {}, movimientosDetalle: [], usuarioCierre: sucursalId === 'suc-centro' ? 'Vendedor demo' : (sucursalId === 'suc-norte' ? 'Vendedor Norte' : 'Distribuidora') };
    fondos[sucursalId] = contado;
  }));
  // Hoy: algunas ventas después de abrir la caja.
  const minutos = Math.max(20, Math.floor((ahora - apertura) / 60000));
  [['efectivo', 'suc-centro'], ['transferencia', 'suc-norte'], ['tarjeta_credito', 'suc-centro'], ['efectivo', 'suc-norte']].forEach(([metodo, sucursalId], i) => {
    const f = new Date(apertura.getTime() + Math.floor(minutos * (i + 1) / 5) * 60000);
    if (f < ahora) { const m = venta(f, metodo); m.sucursalId = sucursalId; m.usuario = sucursalId === 'suc-centro' ? 'Vendedor demo' : 'Vendedor Norte'; }
  });
  return { movimientos, historial, fondos };
};

export const crearDatosDemo = () => {
  const ahora = new Date();
  const productos = {};
  P.forEach(([categoria, marca, descripcion, costo, precio, cantidad, stockMinimo, proveedor, unidad], i) => {
    const n = String(i + 1).padStart(6, '0');
    productos[`demo-p${i + 1}`] = {
      codigo: n, codigoInterno: n, codigoBarras: `7790${String(100000000 + i * 7919).slice(0, 9)}`,
      codigoTipoPrincipal: 'interno', categoria, marca, descripcion, costo, costoOriginal: costo, monedaCosto: 'ARS',
      ganancia: String(Math.round((precio / costo - 1) * 100)), precio, iva: '21', cantidad, stockMinimo, unidad,
      proveedor, redondeoPrecio: 'ninguno', imagenes: [], fechaActualizacion: ahora.toISOString(), actualizado: ahora.toISOString()
    };
  });
  const BULTOS = { 'demo-p1': ['Caja', 10], 'demo-p3': ['Bolsa', 10], 'demo-p4': ['Caja', 20], 'demo-p9': ['Pack', 8], 'demo-p11': ['Caja', 24], 'demo-p13': ['Caja', 12], 'demo-p14': ['Caja', 12], 'demo-p24': ['Caja', 10], 'demo-p31': ['Caja', 12] };
  Object.entries(BULTOS).forEach(([id, [nombre, n]]) => { productos[id].unidadCompra = nombre; productos[id].unidadesPorCompra = n; productos[id].cantidad *= 3; });
  const proveedores = {};
  PROVEEDORES.forEach((nombre, i) => { proveedores[`demo-prov${i + 1}`] = { nombre, whatsapp: `362400${String(1000 + i)}`, cuit: '', direccion: 'Resistencia, Chaco' }; });
  const clientes = {};
  CLIENTES.forEach(([nombre, whatsapp, condicionFiscal, documento], i) => { clientes[`demo-c${i + 1}`] = { nombre, whatsapp, condicionFiscal, documento, direccion: i ? 'Resistencia, Chaco' : '', saldo: 0, limiteCuentaCorriente: 0 }; });
  Object.assign(clientes['demo-c3'], { listaPreciosId: 'lst-mayor', bloquearConVencidos: true, plazoCuentaCorrienteDias: 7, limiteCuentaCorriente: 900000 });
  Object.assign(clientes['demo-c4'], { listaPreciosId: 'lst-mayor', bloquearConVencidos: true, plazoCuentaCorrienteDias: 30, limiteCuentaCorriente: 3000000 });
  Object.assign(clientes['demo-c7'], { listaPreciosId: 'lst-mayor', bloquearConVencidos: true, plazoCuentaCorrienteDias: 15, limiteCuentaCorriente: 1500000 });
  const apertura = new Date(ahora); apertura.setHours(8, 30, 0, 0);
  if (apertura > ahora) apertura.setTime(ahora.getTime() - 60 * 60 * 1000);
  const { movimientos, historial, fondos } = crearHistorial(productos, clientes, apertura, ahora);
  // Stock repartido: una parte en cada sucursal, el resto en el depósito central.
  Object.values(productos).forEach((pr, i) => {
    const kg = pr.unidad === 'kg';
    const parte = (f) => (kg ? Math.round(pr.cantidad * f * 1000) / 1000 : Math.floor(pr.cantidad * f));
    pr.stockSucursales = { 'suc-centro': parte(i % 5 === 0 ? 0.1 : 0.35), 'suc-norte': parte(i % 7 === 0 ? 0 : 0.25) };
  });
  const ayer = new Date(ahora.getTime() - 86400000); ayer.setHours(9, 40, 0, 0);
  const hoyEnvio = new Date(Math.max(apertura.getTime() + 20 * 60000, ahora.getTime() - 40 * 60000));
  const itemTr = (id, cantidad, recibido) => ({ productoId: id, codigo: productos[id].codigo, descripcion: productos[id].descripcion, unidad: productos[id].unidad, cantidad, ...(recibido !== undefined ? { recibido } : {}) });
  const transferencias = {
    'demo-t1': { numero: 1, fecha: ayer.toISOString(), origenId: 'suc-deposito', destinoId: 'suc-norte', items: [itemTr('demo-p1', 12, 12), itemTr('demo-p8', 4.5, 4.38), itemTr('demo-p9', 12, 12)], notas: 'Reposición semanal', estado: 'recibida', usuario: 'Administrador demo', fechaRecepcion: new Date(ayer.getTime() + 3 * 3600000).toISOString(), usuarioRecepcion: 'Vendedor Norte', hayDiferencia: true, merma: 0.12 },
    'demo-t2': { numero: 2, fecha: hoyEnvio.toISOString(), origenId: 'suc-deposito', destinoId: 'suc-centro', items: [itemTr('demo-p11', 24), itemTr('demo-p13', 6), itemTr('demo-p24', 10)], notas: '', estado: 'enviada', usuario: 'Administrador demo' }
  };
  transferencias['demo-t2'].items.forEach((it) => { productos[it.productoId].cantidad -= it.cantidad; });
  Object.assign(transferencias['demo-t2'], { chofer: 'Juan Gómez', patente: 'AE 482 KD' });
  const hace = (min) => new Date(ahora.getTime() - min * 60000).toISOString();
  const itemPed = (id, cantidad) => ({ productoId: id, codigo: productos[id].codigo, descripcion: productos[id].descripcion, unidad: productos[id].unidad, cantidad });
  const pedidos_sucursal = {
    'demo-ps1': { numero: 1, fecha: hace(35), sucursalId: 'suc-norte', centralId: 'suc-deposito', items: [itemPed('demo-p1', 10), itemPed('demo-p9', 24), itemPed('demo-p13', 12)], notas: 'Para el fin de semana', estado: 'nuevo', usuario: 'Vendedor Norte', historial: [{ estado: 'nuevo', fecha: hace(35), usuario: 'Vendedor Norte' }] },
    'demo-ps2': { numero: 2, fecha: hace(180), sucursalId: 'suc-centro', centralId: 'suc-deposito', items: [itemPed('demo-p11', 12), itemPed('demo-p24', 6)], notas: '', estado: 'preparacion', usuario: 'Vendedor demo', historial: [{ estado: 'nuevo', fecha: hace(180), usuario: 'Vendedor demo' }, { estado: 'recibido', fecha: hace(150), usuario: 'Administrador demo' }, { estado: 'preparacion', fecha: hace(120), usuario: 'Administrador demo' }] }
  };
  return {
    promociones: {
      'demo-pr1': { nombre: 'Sábados bebidas 20 %', tipo: 'porcentaje', valor: 20, alcance: { tipo: 'categoria', productos: [], categoria: 'Bebidas', marca: '' }, desde: '', hasta: '', dias: [6], horaDesde: '08:00', horaHasta: '13:00', sucursales: [], mayoristas: false, activa: true },
      'demo-pr2': { nombre: 'Lavandina 3x2', tipo: 'nxm', valor: 0, lleva: 3, paga: 2, alcance: { tipo: 'productos', productos: ['demo-p13'], categoria: '', marca: '' }, desde: '', hasta: '', dias: [], horaDesde: '', horaHasta: '', sucursales: [], mayoristas: false, activa: true },
      'demo-pr3': { nombre: 'Yerba: llevando 6, 10 % off', tipo: 'desde', valor: 10, desdeCantidad: 6, alcance: { tipo: 'productos', productos: ['demo-p1'], categoria: '', marca: '' }, desde: '', hasta: '', dias: [], horaDesde: '', horaHasta: '', sucursales: [], mayoristas: true, activa: true },
      'demo-pr4': { nombre: 'Coca-Cola a $ 2.990', tipo: 'precio', valor: 2990, alcance: { tipo: 'productos', productos: ['demo-p9'], categoria: '', marca: '' }, desde: '', hasta: '', dias: [1, 2, 3, 4, 5], horaDesde: '', horaHasta: '', sucursales: [], mayoristas: false, activa: true }
    },
    productos, proveedores, clientes, movimientos, historial_caja: historial, transferencias, pedidos_sucursal,
    vendedores: { 'demo-vend1': { nombre: 'Lucía Fernández', telefono: '3624778899', comisionPorcentaje: 5, fechaCreacion: ahora.toISOString(), fechaActualizacion: ahora.toISOString() } },
    usuarios: {
      'demo-admin': { username: 'demo', password: 'demo', nombre: 'Administrador demo', rol: 'admin', permisos: {} },
      'demo-vend': { username: 'vendedor', password: 'vendedor', nombre: 'Vendedor demo', rol: 'vendedor', permisos: {}, puedeVerCaja: true, sucursalId: 'suc-centro' },
      'demo-distri': { username: 'distri', password: 'distri', nombre: 'Distribuidora', rol: 'vendedor', permisos: {}, puedeVerCaja: true, sucursalId: 'suc-distri' },
      'demo-norte': { username: 'norte', password: 'norte', nombre: 'Vendedor Norte', rol: 'vendedor', permisos: {}, puedeVerCaja: true, sucursalId: 'suc-norte' }
    },
    sistema: {
      caja: { estado: 'cerrada', fechaApertura: null, efectivoInicial: 0, chequesInicial: 0 },
      'caja_suc-centro': { estado: 'abierta', fechaApertura: apertura.toISOString(), efectivoInicial: fondos['suc-centro'], chequesInicial: 0 },
      'caja_suc-distri': { estado: 'abierta', fechaApertura: apertura.toISOString(), efectivoInicial: fondos['suc-distri'], chequesInicial: 0 },
      'caja_suc-norte': { estado: 'abierta', fechaApertura: apertura.toISOString(), efectivoInicial: fondos['suc-norte'], chequesInicial: 0 },
      configuracion: {
        nombre: 'TIENDA DEMO', direccion: 'Av. Demo 1234, Resistencia', web: 'www.seniorflow.com.ar', whatsapp: '3624000000', correo: 'demo@seniorflow.com.ar',
        pagoAlias: 'comercio.demo', pagoTitular: 'Comercio Demo', pagoBanco: 'Banco Demo',
        tarjetasPlanes: [
          { id: 'plan-deb', tarjeta: 'Débito', tipo: 'debito', plan: 'Débito', cuotas: 1, color: '#0f766e', activo: true },
          { id: 'plan-1', tarjeta: 'Visa / Master', tipo: 'credito', plan: '1 pago', cuotas: 1, color: '#1d4ed8', activo: true },
          { id: 'plan-3', tarjeta: 'Visa / Master', tipo: 'credito', plan: '3 cuotas', cuotas: 3, descuentoComercio: 12, color: '#1d4ed8', activo: true },
          { id: 'plan-6', tarjeta: 'Visa / Master', tipo: 'credito', plan: '6 cuotas', cuotas: 6, descuentoComercio: 22, color: '#1d4ed8', activo: true }
        ],
        impresionTicket: { activo: false, ancho: '80', porDefecto: 'a4', alGuardar: 'preguntar', pie: 'Gracias por su compra' },
        listasPrecios: [{ id: 'lst-mayor', nombre: 'Mayorista', porcentaje: -15, redondeo: '10' }],
        sucursales: {
          activo: true,
          lista: [
            { id: 'suc-deposito', nombre: 'Depósito central', direccion: 'Ruta 11 km 1003', tipo: 'deposito', puntoVenta: '' },
            { id: 'suc-centro', nombre: 'Sucursal Centro', direccion: 'Av. Demo 1234', tipo: 'sucursal', puntoVenta: '3' },
            { id: 'suc-norte', nombre: 'Sucursal Norte', direccion: 'Calle 25 de Mayo 880', tipo: 'sucursal', puntoVenta: '4' },
            { id: 'suc-distri', nombre: 'Distribuidora', direccion: 'Ruta 11 km 1003 (depósito)', tipo: 'sucursal', puntoVenta: '5', stockDe: 'deposito', listaPreciosId: 'lst-mayor' }
          ]
        }
      }
    },
  };
};
