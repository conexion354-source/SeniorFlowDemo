const usuario = { uid: 'demo', isAnonymous: true };
export const getAuth = () => ({ currentUser: usuario });
export const onAuthStateChanged = (a, cb) => { setTimeout(() => cb(usuario), 20); return () => {}; };
export const signInAnonymously = async () => ({ user: usuario });
export const signInWithCustomToken = async () => ({ user: usuario });
