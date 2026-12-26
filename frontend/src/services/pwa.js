import { useSyncExternalStore } from 'react';

let convite = null;
const ouvintes = new Set();
const avisar = () => ouvintes.forEach((f) => f());

export function iniciarPWA() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    convite = e;
    avisar();
  });
  window.addEventListener('appinstalled', () => {
    convite = null;
    avisar();
  });
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
}

export function usePodeInstalar() {
  return useSyncExternalStore(
    (f) => {
      ouvintes.add(f);
      return () => ouvintes.delete(f);
    },
    () => convite !== null,
  );
}

export async function instalar() {
  const atual = convite;
  if (!atual) return;
  convite = null;
  await atual.prompt();
  avisar();
}
