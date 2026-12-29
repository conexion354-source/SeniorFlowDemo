// Las fotos de la demo quedan en el navegador como data URL.
export const getStorage = () => ({});
const guardadas = new Map();
export const ref = (s, ruta) => ({ ruta });
export const uploadString = async (r, valor, formato) => { guardadas.set(r.ruta, formato === 'data_url' ? valor : `data:image/jpeg;base64,${valor}`); return { ref: r }; };
export const getDownloadURL = async (r) => guardadas.get(r.ruta) || '';
