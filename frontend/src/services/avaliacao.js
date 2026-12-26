import { novoId, hoje, dataBR } from './formato.js';

export const NECESSIDADES = [
  'Fazer orçamento e dar preço',
  'Controlar minhas ferramentas',
  'Saber usar e conservar ferramentas',
  'Trabalhar com segurança',
  'Usar aplicativos no celular',
];
export const TAREFAS = [
  'Simulei um orçamento',
  'Registrei uma ferramenta',
  'Consultei o guia de ferramentas',
  'Consultei o trabalho seguro',
  'Consultei a sustentabilidade',
  'Consultei as doações',
];
export const USARIA = ['Sim', 'Talvez', 'Não'];

export const novaAvaliacao = () => ({
  id: novoId(),
  data: hoje(),
  necessidades: [],
  tarefas: [],
  facilidade: 0,
  utilidade: 0,
  usaria: '',
  dificuldade: '',
  sugestao: '',
});

const media = (lista, campo) => (lista.length ? lista.reduce((s, a) => s + a[campo], 0) / lista.length : 0);
const contar = (lista, campo, opcoes) =>
  opcoes.map((o) => [o, lista.filter((a) => (Array.isArray(a[campo]) ? a[campo].includes(o) : a[campo] === o)).length]);

export const consolidar = (lista) => ({
  participantes: lista.length,
  facilidade: media(lista, 'facilidade'),
  utilidade: media(lista, 'utilidade'),
  necessidades: contar(lista, 'necessidades', NECESSIDADES),
  tarefas: contar(lista, 'tarefas', TAREFAS),
  usaria: contar(lista, 'usaria', USARIA),
});

export const nota = (n) => n.toFixed(1).replace('.', ',');

export function textoResultados(lista) {
  const c = consolidar(lista);
  const bloco = (titulo, pares) => ['', titulo, ...pares.map(([o, n]) => `- ${o}: ${n} de ${c.participantes}`)];
  const falas = (titulo, campo) => {
    const t = lista.map((a) => a[campo].trim()).filter(Boolean);
    return t.length ? ['', titulo, ...t.map((x) => `- ${x}`)] : [];
  };
  return [
    'RESULTADOS DA AVALIAÇÃO DO VFO',
    `Datas: ${[...new Set(lista.map((a) => a.data))].sort().map(dataBR).join(', ')}`,
    `Avaliações registradas: ${c.participantes}`,
    `Facilidade de uso (1 a 5): ${nota(c.facilidade)}`,
    `Utilidade para o trabalho (1 a 5): ${nota(c.utilidade)}`,
    ...bloco('Necessidades apontadas', c.necessidades),
    ...bloco('Funcionalidades experimentadas', c.tarefas),
    ...bloco('Usaria no dia a dia', c.usaria),
    ...falas('Dificuldades relatadas', 'dificuldade'),
    ...falas('Sugestões', 'sugestao'),
  ].join('\n');
}

// Aspas duplicadas e apóstrofo antes de = + - @ para o Excel não tratar resposta como fórmula.
const celula = (v) => {
  const t = String(v ?? '');
  return `"${(/^[=+\-@\t\r]/.test(t) ? `'${t}` : t).replace(/"/g, '""')}"`;
};

export function csvResultados(lista) {
  const linhas = [
    ['Nº', 'Data', 'Necessidades', 'Funcionalidades experimentadas', 'Facilidade', 'Utilidade', 'Usaria', 'Dificuldade', 'Sugestão'],
    ...lista.map((a, i) => [
      i + 1, dataBR(a.data), a.necessidades.join(' | '), a.tarefas.join(' | '), a.facilidade, a.utilidade, a.usaria, a.dificuldade, a.sugestao,
    ]),
  ];
  return `\ufeff${linhas.map((l) => l.map(celula).join(';')).join('\r\n')}`;
}
