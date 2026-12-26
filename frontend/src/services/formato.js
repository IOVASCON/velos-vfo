// Números, datas e textos no padrão brasileiro.

// Aceita "1.234,56", "1234,56", "12.5" e "1.234". Devolve 0 se não for número válido.
export function lerNumero(texto) {
  if (typeof texto === 'number') return Number.isFinite(texto) && texto > 0 ? texto : 0;
  let t = String(texto ?? '').replace(/[R$\s%]/g, '');
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  if (!/^\d*\.?\d*$/.test(t)) return 0;
  const n = Number(t);
  return Number.isFinite(n) ? n : 0;
}

export function numeroValido(texto) {
  const t = String(texto ?? '').trim();
  return t === '' || /^(\d+|\d{1,3}(\.\d{3})+)(,\d*)?$|^\d+\.\d*$/.test(t);
}

export const paraCentavos = (texto) => Math.round(lerNumero(texto) * 100 + 1e-6);

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const reais = (centavos) => moeda.format(centavos / 100).replace(/\u00a0/g, ' ');

const doisDigitos = (n) => String(n).padStart(2, '0');
const emISO = (d) => `${d.getFullYear()}-${doisDigitos(d.getMonth() + 1)}-${doisDigitos(d.getDate())}`;

// Data local: toISOString() usaria o horário de Londres e viraria o dia às 21h no Brasil.
export const hoje = () => emISO(new Date());

export function dataBR(iso) {
  const p = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso ?? '');
  return p ? `${p[3]}/${p[2]}/${p[1]}` : '';
}

export function somarMeses(iso, meses) {
  const p = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso ?? '');
  if (!p || !meses) return '';
  const ano = Number(p[1]);
  const mes = Number(p[2]) - 1 + Number(meses);
  const ultimoDia = new Date(ano, mes + 1, 0).getDate();
  return emISO(new Date(ano, mes, Math.min(Number(p[3]), ultimoDia)));
}

export const semAcento = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// crypto.randomUUID não existe quando o celular abre o app pela rede local (sem https).
export const novoId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
