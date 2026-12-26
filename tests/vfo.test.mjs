// Testes do VFO. Rodar dentro de frontend: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { lerNumero, numeroValido, paraCentavos, reais, somarMeses, dataBR, semAcento } from '../frontend/src/services/formato.js';
import { calcular, novoOrcamento, orcamentoExemplo, textoCliente, textoDetalhado, totalItem } from '../frontend/src/services/calculo.js';
import { novaFerramenta, proximaRevisao, revisaoVencida, resumo } from '../frontend/src/services/ferramentas.js';
import { consolidar, csvResultados, novaAvaliacao, textoResultados, TAREFAS } from '../frontend/src/services/avaliacao.js';
import { lerBackup, mesclar, montarBackup } from '../frontend/src/services/backup.js';
import { decidir } from '../frontend/src/assets/conteudo/sustentabilidade.js';
import { FERRAMENTAS } from '../frontend/src/assets/conteudo/guia.js';

test('exemplo do registro acadêmico: 400 + 150 + 40 com 15% = 678,50', () => {
  const c = calcular(orcamentoExemplo());
  assert.deepEqual(c, { maoDeObra: 40000, materiais: 15000, despesas: 4000, custo: 59000, acrescimo: 8850, total: 67850 });
  assert.equal(reais(c.total), 'R$ 678,50');
});
test('lê números no padrão brasileiro', () => {
  assert.equal(lerNumero('1.234,56'), 1234.56);
  assert.equal(lerNumero('1.234'), 1234);
  assert.equal(lerNumero('12.5'), 12.5);
  assert.equal(lerNumero('R$ 40,00'), 40);
  assert.equal(lerNumero(''), 0);
  assert.equal(lerNumero('-5'), 0);
  assert.equal(lerNumero('abc'), 0);
  assert.equal(numeroValido('-5'), false);
  assert.equal(numeroValido('1,2,3'), false);
  assert.equal(numeroValido('1.234,56'), true);
});
test('centavos sem erro de arredondamento', () => {
  assert.equal(paraCentavos('1,005'), 101);
  assert.equal(paraCentavos('19,99'), 1999);
  assert.equal(totalItem({ quantidade: '3', valor: '0,10' }), 30);
  assert.equal(totalItem({ quantidade: '2,5', valor: '19,99' }), 4998);
});
test('orçamento vazio dá zero', () => assert.equal(calcular(novoOrcamento()).total, 0));
test('texto do cliente não revela custo nem acréscimo', () => {
  const t = textoCliente(orcamentoExemplo());
  assert.match(t, /R\$ 678,50/);
  assert.doesNotMatch(t, /590|88,50|Acréscimo|Custo/);
  assert.match(textoDetalhado(orcamentoExemplo()), /Acréscimo de 15%: R\$ 88,50/);
});
test('datas: fim de mês e virada de ano', () => {
  assert.equal(somarMeses('2027-01-31', 1), '2027-02-28');
  assert.equal(somarMeses('2026-12-23', 1), '2027-01-23');
  assert.equal(dataBR('2027-01-09'), '09/01/2027');
});
test('revisão vence no dia marcado', () => {
  const f = { ...novaFerramenta(), nome: 'Furadeira', ultimaRevisao: '2026-12-23', intervalo: '3', valor: '350,00' };
  assert.equal(proximaRevisao(f), '2027-03-23');
  assert.equal(revisaoVencida(f, '2027-03-22'), false);
  assert.equal(revisaoVencida(f, '2027-03-23'), true);
  assert.equal(revisaoVencida({ ...f, intervalo: '' }, '2030-01-01'), false);
  assert.deepEqual(resumo([f], '2027-03-23'), { quantidade: 1, valor: 35000, atencao: 1, emprestadas: 0 });
});
test('avaliação consolida e exporta com segurança', () => {
  const a = { ...novaAvaliacao(), tarefas: [TAREFAS[0]], facilidade: 5, utilidade: 4, usaria: 'Sim', dificuldade: '=1+1' };
  const b = { ...novaAvaliacao(), tarefas: [TAREFAS[0], TAREFAS[1]], facilidade: 4, utilidade: 4, usaria: 'Talvez' };
  const c = consolidar([a, b]);
  assert.equal(c.facilidade, 4.5);
  assert.deepEqual(c.tarefas[0], [TAREFAS[0], 2]);
  assert.match(textoResultados([a, b]), /Facilidade de uso \(1 a 5\): 4,5/);
  assert.match(csvResultados([a]), /"'=1\+1"/);
});
test('cópia de segurança: ida e volta, mescla e arquivo inválido', () => {
  const o = orcamentoExemplo();
  const volta = lerBackup(montarBackup({ orcamentos: [o], ferramentas: [], avaliacoes: [] }));
  assert.deepEqual(volta.orcamentos, [o]);
  assert.deepEqual(mesclar([{ id: 'a', v: 1 }, { id: 'b' }], [{ id: 'a', v: 2 }]), [{ id: 'a', v: 2 }, { id: 'b' }]);
  assert.throws(() => lerBackup('{"x":1}'), /não é uma cópia/);
  assert.throws(() => lerBackup('texto'), /não é uma cópia/);
  const torto = lerBackup(JSON.stringify({ aplicativo: 'VFO', formato: 1, orcamentos: [{ id: 'x', maoDeObra: [null, { valor: 5 }] }] }));
  assert.equal(calcular(torto.orcamentos[0]).total, 0);
});
test('ferramenta insegura nunca é indicada para uso ou doação', () => {
  for (const funciona of [true, false]) for (const conserto of [true, false]) for (const uso of [true, false]) {
    assert.doesNotMatch(decidir({ segura: false, funciona, conserto, uso }).titulo, /continue usando|Passe adiante/);
  }
  assert.equal(decidir({ segura: true }), null);
});
test('guia completo e sem ficha repetida', () => {
  assert.equal(new Set(FERRAMENTAS.map((f) => f.id)).size, FERRAMENTAS.length);
  for (const f of FERRAMENTAS) assert.ok(f.uso && f.como.length && f.cuidados.length, f.nome);
});
