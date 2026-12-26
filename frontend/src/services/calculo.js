import { lerNumero, paraCentavos, reais, dataBR, novoId, hoje } from './formato.js';

export const GRUPOS = [
  { chave: 'maoDeObra', titulo: 'Mão de obra', exemplo: 'Ex.: pintura da sala', unidade: 'Dias ou qtd.' },
  { chave: 'materiais', titulo: 'Materiais', exemplo: 'Ex.: lata de tinta', unidade: 'Quantidade' },
  { chave: 'despesas', titulo: 'Transporte e despesas', exemplo: 'Ex.: combustível', unidade: 'Quantidade' },
];

export const novoItem = () => ({ id: novoId(), descricao: '', quantidade: '1', valor: '' });

export const novoOrcamento = () => ({
  id: novoId(),
  servico: '',
  cliente: '',
  data: hoje(),
  validadeDias: '15',
  prazo: '',
  maoDeObra: [novoItem()],
  materiais: [novoItem()],
  despesas: [novoItem()],
  acrescimo: '15',
});

export const orcamentoExemplo = () => ({
  ...novoOrcamento(),
  servico: 'Exemplo: pintura de um quarto',
  maoDeObra: [{ ...novoItem(), descricao: 'Preparação e pintura', quantidade: '2', valor: '200,00' }],
  materiais: [{ ...novoItem(), descricao: 'Tinta, lixa e fita', valor: '150,00' }],
  despesas: [{ ...novoItem(), descricao: 'Transporte', valor: '40,00' }],
});

// Todas as contas são feitas em centavos inteiros, para não haver erro de arredondamento.
export const totalItem = (item) => Math.round(lerNumero(item.quantidade) * paraCentavos(item.valor) + 1e-6);

export function calcular(orcamento) {
  const grupos = Object.fromEntries(
    GRUPOS.map(({ chave }) => [chave, (orcamento[chave] ?? []).reduce((s, i) => s + totalItem(i), 0)]),
  );
  const custo = grupos.maoDeObra + grupos.materiais + grupos.despesas;
  const acrescimo = Math.round((custo * lerNumero(orcamento.acrescimo)) / 100 + 1e-6);
  return { ...grupos, custo, acrescimo, total: custo + acrescimo };
}

const cabecalho = (o) =>
  [
    `ORÇAMENTO – ${o.servico || 'Serviço'}`,
    o.cliente && `Cliente: ${o.cliente}`,
    `Data: ${dataBR(o.data)}`,
    o.prazo && `Prazo do serviço: ${o.prazo}`,
  ].filter(Boolean);

const validade = (o) => (lerNumero(o.validadeDias) ? [`Validade: ${lerNumero(o.validadeDias)} dias`] : []);

// Para o cliente: o que está incluído e o preço final. Não revela o custo nem o acréscimo.
export function textoCliente(o) {
  const incluidos = GRUPOS.slice(0, 2).flatMap(({ chave }) => o[chave].filter((i) => i.descricao.trim()));
  return [
    ...cabecalho(o),
    ...(incluidos.length ? ['', 'Incluído:', ...incluidos.map((i) => `- ${i.descricao.trim()}`)] : []),
    '',
    `Valor total: ${reais(calcular(o).total)}`,
    ...validade(o),
  ].join('\n');
}

export function textoDetalhado(o) {
  const c = calcular(o);
  const linhas = GRUPOS.flatMap(({ chave, titulo }) => {
    const itens = o[chave].filter((i) => totalItem(i) > 0);
    if (!itens.length) return [];
    return [
      '',
      `${titulo}: ${reais(c[chave])}`,
      ...itens.map((i) => `- ${i.descricao.trim() || titulo}: ${i.quantidade} x ${reais(paraCentavos(i.valor))} = ${reais(totalItem(i))}`),
    ];
  });
  return [
    ...cabecalho(o),
    ...linhas,
    '',
    `Custo: ${reais(c.custo)}`,
    `Acréscimo de ${o.acrescimo || 0}%: ${reais(c.acrescimo)}`,
    `Valor total: ${reais(c.total)}`,
    ...validade(o),
  ].join('\n');
}
