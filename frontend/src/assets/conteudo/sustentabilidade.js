export const CONSERVACAO = [
  'Limpe a ferramenta no fim do dia, antes que a massa ou a tinta endureça.',
  'Guarde em lugar seco. Metal guardado por muito tempo pede uma camada fina de óleo.',
  'Enrole os cabos elétricos sem dobrar e pendure.',
  'Afie ou troque lâminas e brocas gastas: forçar a máquina queima o motor.',
  'Anote a data da revisão em Minhas ferramentas e receba o aviso no app.',
];
export const RESIDUOS = [
  { classe: 'Classe A', oque: 'Tijolo, bloco, telha cerâmica, concreto, argamassa e terra', destino: 'Reutilizar ou enviar para reciclagem como agregado.' },
  { classe: 'Classe B', oque: 'Madeira, metal, plástico, papelão, vidro, gesso e lata de tinta vazia, só com película seca', destino: 'Separar por tipo e enviar para reciclagem.' },
  { classe: 'Classe C', oque: 'Materiais sem reciclagem viável, como algumas lixas e massas', destino: 'Guardar separado e destinar conforme as normas.' },
  { classe: 'Classe D', oque: 'Tinta, solvente, óleo, amianto e materiais contaminados', destino: 'Resíduo perigoso: nunca no lixo comum, no ralo ou na terra.' },
];
export const PERGUNTAS = [
  { id: 'segura', texto: 'A ferramenta está segura, sem trinca, fio exposto ou proteção faltando?' },
  { id: 'funciona', texto: 'Ela ainda funciona bem?' },
  { id: 'conserto', texto: 'O conserto é possível e custa bem menos que uma nova?' },
  { id: 'uso', texto: 'Você ainda usa essa ferramenta?' },
];
// Regra: segurança vem primeiro. Ferramenta insegura nunca é indicada para uso ou doação.
export function decidir(r) {
  if (Object.keys(r).length < PERGUNTAS.length) return null;
  if (r.segura && r.funciona) {
    return r.uso
      ? { titulo: 'Conserve e continue usando', texto: 'Limpe, guarde bem e marque a próxima revisão.' }
      : { titulo: 'Passe adiante', texto: 'Doe, empreste ou venda. Alguém pode começar a trabalhar com ela.' };
  }
  if (r.conserto) {
    return { titulo: 'Conserte antes de usar', texto: r.uso ? 'Procure uma assistência técnica. Não use até estar segura.' : 'Depois do conserto e de um teste, ela pode ser doada.' };
  }
  return { titulo: 'Descarte do jeito certo', texto: 'Separe metal e plástico para reciclagem. Leve bateria e parte elétrica a um ponto de coleta de eletrônicos.' };
}
