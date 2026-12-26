import { useSyncExternalStore } from 'react';

// Rotas depois do # : funcionam em qualquer hospedagem e com o botão voltar do celular.
const assinar = (f) => {
  window.addEventListener('hashchange', f);
  return () => window.removeEventListener('hashchange', f);
};
export const useRota = () => {
  const hash = useSyncExternalStore(assinar, () => window.location.hash);
  const [modulo = '', parte = ''] = hash.replace(/^#\/?/, '').split('/');
  return { modulo, parte: decodeURIComponent(parte) };
};
export const ir = (caminho) => {
  window.location.hash = `/${caminho}`;
};
// Troca a tela sem deixar o formulário no histórico (usado depois de salvar ou excluir).
export const trocar = (caminho) => window.location.replace(`#/${caminho}`);
