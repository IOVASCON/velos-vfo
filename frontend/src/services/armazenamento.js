import { useCallback, useEffect, useState } from 'react';
import { COLECOES, montarBackup, mesclar, lerBackup } from './backup.js';

// Os dados ficam somente neste aparelho, no armazenamento do navegador.
const chave = (nome) => `vfo.${nome}`;

export function ler(nome, padrao) {
  try {
    const texto = localStorage.getItem(chave(nome));
    return texto ? JSON.parse(texto) : padrao;
  } catch {
    return padrao;
  }
}

export function gravar(nome, valor) {
  try {
    if (valor === null) localStorage.removeItem(chave(nome));
    else localStorage.setItem(chave(nome), JSON.stringify(valor));
    return true;
  } catch {
    return false;
  }
}

export function useColecao(nome) {
  const [lista, setLista] = useState(() => ler(nome, []));
  useEffect(() => {
    const atualizar = (e) => {
      if (e.key === chave(nome) || e.key === null) setLista(ler(nome, []));
    };
    window.addEventListener('storage', atualizar);
    return () => window.removeEventListener('storage', atualizar);
  }, [nome]);

  const persistir = useCallback(
    (nova) => {
      if (!gravar(nome, nova)) {
        window.alert('Não foi possível salvar neste aparelho. Libere espaço ou saia da navegação anônima e tente de novo.');
        return false;
      }
      setLista(nova);
      return true;
    },
    [nome],
  );

  const salvar = (item) => {
    const atual = ler(nome, []);
    return persistir(atual.some((x) => x.id === item.id) ? atual.map((x) => (x.id === item.id ? item : x)) : [item, ...atual]);
  };
  const excluir = (id) => persistir(ler(nome, []).filter((x) => x.id !== id));
  return { lista, salvar, excluir };
}

export const exportarBackup = () =>
  montarBackup(Object.fromEntries(COLECOES.map((n) => [n, ler(n, [])])));

export function importarBackup(texto) {
  const dados = lerBackup(texto);
  let total = 0;
  for (const nome of COLECOES) {
    total += dados[nome].length;
    if (!gravar(nome, mesclar(ler(nome, []), dados[nome]))) throw new Error('Não há espaço neste aparelho para restaurar a cópia.');
  }
  return total;
}
