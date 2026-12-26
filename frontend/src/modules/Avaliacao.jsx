import { useState } from 'react';
import { Aviso, Escolhas, Texto } from '../components/Comum.jsx';
import { NECESSIDADES, TAREFAS, USARIA, consolidar, csvResultados, nota, novaAvaliacao, textoResultados } from '../services/avaliacao.js';
import { useColecao } from '../services/armazenamento.js';
import { baixar, compartilhar } from '../services/compartilhar.js';
import { hoje } from '../services/formato.js';
import { trocar } from '../services/rota.js';

export default function Avaliacao({ parte }) {
  const { lista, salvar, excluir } = useColecao('avaliacoes');
  if (parte === 'resultados') return <Resultados lista={lista} excluir={excluir} />;
  if (parte === 'obrigado') {
    return (
      <>
        <p className="faixa">Avaliação registrada. Obrigado por ajudar a melhorar o VFO!</p>
        <a className="botao largo" href="#/avaliacao">Registrar outra avaliação</a>
        <a className="botao claro largo" href="#/avaliacao/resultados">Ver os resultados</a>
      </>
    );
  }
  return <Formulario salvar={salvar} total={lista.length} />;
}

const NOTAS = ['1', '2', '3', '4', '5'];

function Formulario({ salvar, total }) {
  const [a, setA] = useState(novaAvaliacao);
  const [erro, setErro] = useState('');
  const mudar = (campo) => (valor) => setA((x) => ({ ...x, [campo]: valor }));
  const guardar = (e) => {
    e.preventDefault();
    if (!a.tarefas.length) return setErro('Marque pelo menos uma coisa que você experimentou.');
    if (!a.facilidade || !a.utilidade || !a.usaria) return setErro('Responda às duas notas e se você usaria o aplicativo.');
    if (salvar(a)) trocar('avaliacao/obrigado');
    return undefined;
  };
  return (
    <form onSubmit={guardar}>
      <p className="apoio">A avaliação é voluntária e anônima. Não escreva nomes, telefones ou documentos.</p>
      <Escolhas varias legenda="O que é mais difícil para você hoje?" opcoes={NECESSIDADES} valor={a.necessidades} aoMudar={mudar('necessidades')} />
      <Escolhas varias legenda="O que você experimentou no aplicativo?" opcoes={TAREFAS} valor={a.tarefas} aoMudar={mudar('tarefas')} />
      <Escolhas linha legenda="Foi fácil de usar? (1 = muito difícil, 5 = muito fácil)" opcoes={NOTAS} valor={String(a.facilidade || '')} aoMudar={(v) => mudar('facilidade')(Number(v))} />
      <Escolhas linha legenda="É útil para o seu trabalho? (1 = nada útil, 5 = muito útil)" opcoes={NOTAS} valor={String(a.utilidade || '')} aoMudar={(v) => mudar('utilidade')(Number(v))} />
      <Escolhas linha legenda="Você usaria no dia a dia?" opcoes={USARIA} valor={a.usaria} aoMudar={mudar('usaria')} />
      <Texto rotulo="Teve alguma dificuldade ou dúvida?" linhas={3} maxLength={500} valor={a.dificuldade} aoMudar={mudar('dificuldade')} />
      <Texto rotulo="O que você melhoraria?" linhas={3} maxLength={500} valor={a.sugestao} aoMudar={mudar('sugestao')} />
      {erro && <p className="erro" role="alert">{erro}</p>}
      <button type="submit" className="botao largo">Enviar avaliação</button>
      <p className="nota">A resposta fica guardada neste aparelho.</p>
      {total > 0 && <p><a href="#/avaliacao/resultados">Ver os resultados ({total})</a></p>}
    </form>
  );
}

function Resultados({ lista, excluir }) {
  const [aviso, setAviso] = useState('');
  if (!lista.length) return <p className="vazio">Ainda não há avaliações neste aparelho. <a href="#/avaliacao">Registrar a primeira</a></p>;
  const c = consolidar(lista);
  const Tabela = ({ titulo, pares }) => (
    <>
      <h2>{titulo}</h2>
      <dl className="barras">
        {pares.map(([o, n]) => (
          <div key={o}><dt>{o}</dt><dd>{n}</dd><i style={{ width: `${(n / c.participantes) * 100}%` }} /></div>
        ))}
      </dl>
    </>
  );
  return (
    <>
      <dl className="conta">
        <div><dt>Avaliações registradas</dt><dd>{c.participantes}</dd></div>
        <div><dt>Facilidade de uso (1 a 5)</dt><dd>{nota(c.facilidade)}</dd></div>
        <div><dt>Utilidade para o trabalho (1 a 5)</dt><dd>{nota(c.utilidade)}</dd></div>
      </dl>
      <Tabela titulo="Necessidades apontadas" pares={c.necessidades} />
      <Tabela titulo="O que experimentaram" pares={c.tarefas} />
      <Tabela titulo="Usariam no dia a dia" pares={c.usaria} />
      <div className="acoes">
        <button type="button" className="botao" onClick={async () => setAviso(await compartilhar('Resultados do VFO', textoResultados(lista)))}>Compartilhar resumo</button>
        <button type="button" className="botao claro" onClick={() => baixar(`vfo_avaliacoes_${hoje()}.csv`, csvResultados(lista), 'text/csv;charset=utf-8')}>Baixar planilha</button>
      </div>
      <Aviso>{aviso}</Aviso>
      <details>
        <summary>Corrigir registros</summary>
        <p>Use só para retirar testes ou registros repetidos.</p>
        {lista.map((a, i) => (
          <button key={a.id} type="button" className="remover" onClick={() => window.confirm('Excluir esta avaliação?') && excluir(a.id)}>
            Excluir a avaliação {i + 1}, facilidade {a.facilidade} e utilidade {a.utilidade}
          </button>
        ))}
      </details>
    </>
  );
}
