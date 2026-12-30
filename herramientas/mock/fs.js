// Firestore de la demo: todo vive en el navegador (localStorage).
// Cada visitante arranca con los datos de ejemplo y puede reiniciarlos.
import { crearDatosDemo } from '../datos-demo.js';
const CLAVE = 'seniorflow-demo-db-v4';
const cargar = () => {
  try {
    const t = localStorage.getItem(CLAVE);
    if (t) {
      const d = JSON.parse(t);
      // Colecciones nuevas de la demo: se suman sin borrar lo que ya probaste.
      if (!d.pedidos_sucursal) { const base = crearDatosDemo(); d.pedidos_sucursal = base.pedidos_sucursal || {}; }
      return d;
    }
  } catch (e) { /* noop */ }
  return crearDatosDemo();
};
const data = cargar();
window.__sfDemoReiniciar = () => { try { localStorage.removeItem(CLAVE); } catch (e) { /* noop */ } location.reload(); };
let guardado = null;
const guardar = () => {
  clearTimeout(guardado);
  guardado = setTimeout(() => {
    try { localStorage.setItem(CLAVE, JSON.stringify(data)); } catch (e) { console.warn('Demo: no se pudo guardar', e); }
  }, 250);
};
guardar();
const subs = new Set(); let n = 0;
export const getFirestore = () => ({});
export const collection = (db, ...p) => ({ col: p.join('/') });
export const doc = (a, ...p) => {
  if (a && a.col) { const id = p[0] || (`d${Date.now().toString(36)}${(++n).toString(36)}${Math.random().toString(36).slice(2, 6)}`); return { col: a.col, id }; }
  const id = p.pop(); return { col: p.join('/'), id };
};
const table = (c) => data[c] || (data[c] = {});
const copia = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
const snapDoc = (r) => ({ id: r.id, exists: () => !!table(r.col)[r.id], data: () => copia(table(r.col)[r.id]), ref: r, metadata: { fromCache: false, hasPendingWrites: false } });
const snap = (t) => {
  if (t.id) return snapDoc(t);
  const docs = Object.keys(table(t.col)).map((id) => snapDoc({ col: t.col, id }));
  return { docs, empty: !docs.length, size: docs.length, forEach: (f) => docs.forEach(f), docChanges: () => [], metadata: { fromCache: false, hasPendingWrites: false } };
};
let aviso = null;
const notify = () => { clearTimeout(aviso); aviso = setTimeout(() => subs.forEach((s) => { try { s.cb(snap(s.t)); } catch (e) { console.error(e); } }), 15); };
export const onSnapshot = (t, a, b) => { const cb = typeof a === 'function' ? a : (a?.next || b); const s = { t, cb }; subs.add(s); setTimeout(() => cb(snap(t)), 15); return () => subs.delete(s); };
const ESP = '__sfOp';
const aplicar = (actual, v) => {
  if (v && typeof v === 'object' && v[ESP] === 'inc') return Number(actual || 0) + v.x;
  if (v && typeof v === 'object' && v[ESP] === 'union') { const arr = Array.isArray(actual) ? [...actual] : []; v.x.forEach((i) => { if (!arr.some((a) => JSON.stringify(a) === JSON.stringify(i))) arr.push(i); }); return arr; }
  if (v && typeof v === 'object' && v[ESP] === 'remove') { const arr = Array.isArray(actual) ? actual : []; return arr.filter((a) => !v.x.some((i) => JSON.stringify(a) === JSON.stringify(i))); }
  if (v && typeof v === 'object' && v[ESP] === 'delete') return undefined;
  return copia(v);
};
const fusionar = (base, cambios, profundo) => {
  const out = { ...(base || {}) };
  Object.entries(cambios || {}).forEach(([k, v]) => {
    if (k.includes('.')) {
      const partes = k.split('.'); let obj = out;
      partes.slice(0, -1).forEach((pp) => { obj[pp] = { ...(obj[pp] && typeof obj[pp] === 'object' ? obj[pp] : {}) }; obj = obj[pp]; });
      const u = partes[partes.length - 1]; const r = aplicar(obj[u], v); if (r === undefined) delete obj[u]; else obj[u] = r;
      return;
    }
    if (profundo && v && typeof v === 'object' && !Array.isArray(v) && !v[ESP] && out[k] && typeof out[k] === 'object' && !Array.isArray(out[k])) { out[k] = fusionar(out[k], v, true); return; }
    const r = aplicar(out[k], v); if (r === undefined) delete out[k]; else out[k] = r;
  });
  return out;
};
const limpiar = (v) => fusionar({}, v, false);
export const setDoc = async (r, v, o) => { table(r.col)[r.id] = o?.merge ? fusionar(table(r.col)[r.id], v, true) : limpiar(v); guardar(); notify(); };
export const updateDoc = async (r, v) => { table(r.col)[r.id] = fusionar(table(r.col)[r.id], v, false); guardar(); notify(); };
export const addDoc = async (c, v) => { const r = doc(c); await setDoc(r, v); return r; };
export const deleteDoc = async (r) => { delete table(r.col)[r.id]; guardar(); notify(); };
export const getDoc = async (r) => snapDoc(r);
export const getDocs = async (c) => snap(c);
export const increment = (x) => ({ [ESP]: 'inc', x: Number(x) || 0 });
export const arrayUnion = (...x) => ({ [ESP]: 'union', x });
export const arrayRemove = (...x) => ({ [ESP]: 'remove', x });
export const deleteField = () => ({ [ESP]: 'delete' });
export const serverTimestamp = () => new Date().toISOString();
export const writeBatch = () => { const q = []; return { set: (...a) => { q.push(() => setDoc(...a)); }, update: (...a) => { q.push(() => updateDoc(...a)); }, delete: (...a) => { q.push(() => deleteDoc(...a)); }, commit: async () => { for (const f of q) await f(); } }; };
export const runTransaction = async (d, f) => f({ get: getDoc, set: (...a) => { setDoc(...a); }, update: (...a) => { updateDoc(...a); }, delete: (...a) => { deleteDoc(...a); } });
