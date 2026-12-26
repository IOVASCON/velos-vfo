// Cópia de segurança em arquivo .json. Funções puras, testadas em tests/vfo.test.mjs.
import { novoOrcamento, GRUPOS } from './calculo.js';
import { novaFerramenta } from './ferramentas.js';
import { novaAvaliacao } from './avaliacao.js';

export const COLECOES = ['orcamentos', 'ferramentas', 'avaliacoes'];
const MODELOS = { orcamentos: novoOrcamento, ferramentas: novaFerramenta, avaliacoes: novaAvaliacao };

export const montarBackup = (dados) =>
  JSON.stringify({ aplicativo: 'VFO', formato: 1, geradoEm: new Date().toISOString(), ...dados }, null, 2);

// Só aceita campos conhecidos e do mesmo tipo do modelo; o resto recebe o valor padrão.
function ajustar(nome, bruto) {
  const modelo = MODELOS[nome]();
  const item = {};
  for (const [campo, padrao] of Object.entries(modelo)) {
    const v = bruto[campo];
    const mesmoTipo = Array.isArray(padrao) ? Array.isArray(v) : typeof v === typeof padrao;
    item[campo] = mesmoTipo ? v : padrao;
  }
  if (nome === 'orcamentos') {
    for (const { chave } of GRUPOS) {
      item[chave] = item[chave].filter((i) => i && typeof i === 'object').map((i, n) => ({
        id: String(i.id ?? n), descricao: String(i.descricao ?? ''), quantidade: String(i.quantidade ?? ''), valor: String(i.valor ?? ''),
      }));
    }
  }
  if (nome === 'avaliacoes') {
    for (const c of ['necessidades', 'tarefas']) item[c] = item[c].filter((x) => typeof x === 'string');
  }
  return item;
}

export function lerBackup(texto) {
  let dados;
  try {
    dados = JSON.parse(texto);
  } catch {
    throw new Error('Este arquivo não é uma cópia de segurança do VFO.');
  }
  if (dados?.aplicativo !== 'VFO' || dados.formato !== 1) throw new Error('Este arquivo não é uma cópia de segurança do VFO.');
  return Object.fromEntries(
    COLECOES.map((n) => [
      n,
      (Array.isArray(dados[n]) ? dados[n] : []).filter((x) => x && typeof x === 'object' && typeof x.id === 'string').map((x) => ajustar(n, x)),
    ]),
  );
}

// O que veio da cópia substitui o registro de mesmo id; o que só existe no aparelho é mantido.
export const mesclar = (atual, vindo) => {
  const ids = new Set(vindo.map((x) => x.id));
  return [...vindo, ...atual.filter((x) => !ids.has(x.id))];
};
