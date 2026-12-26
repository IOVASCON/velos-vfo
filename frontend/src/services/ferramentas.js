import { somarMeses, hoje, novoId, paraCentavos } from './formato.js';

export const CATEGORIAS = ['Manual', 'Elétrica', 'Medição', 'Segurança (EPI)', 'Acesso e apoio', 'Outra'];
export const SITUACOES = ['Em uso', 'Precisa de conserto', 'Emprestada', 'Guardada'];
export const INTERVALOS = [
  ['', 'Não quero aviso'],
  ['1', 'Todo mês'],
  ['3', 'A cada 3 meses'],
  ['6', 'A cada 6 meses'],
  ['12', 'Uma vez por ano'],
];

export const novaFerramenta = () => ({
  id: novoId(),
  nome: '',
  categoria: 'Manual',
  situacao: 'Em uso',
  comQuem: '',
  valor: '',
  ultimaRevisao: hoje(),
  intervalo: '',
  observacoes: '',
});

export const proximaRevisao = (f) => somarMeses(f.ultimaRevisao, Number(f.intervalo));

export function revisaoVencida(f, dia = hoje()) {
  const proxima = proximaRevisao(f);
  return Boolean(proxima) && proxima <= dia;
}

export const precisaAtencao = (f, dia) => f.situacao === 'Precisa de conserto' || revisaoVencida(f, dia);

export const resumo = (lista, dia) => ({
  quantidade: lista.length,
  valor: lista.reduce((s, f) => s + paraCentavos(f.valor), 0),
  atencao: lista.filter((f) => precisaAtencao(f, dia)).length,
  emprestadas: lista.filter((f) => f.situacao === 'Emprestada').length,
});
