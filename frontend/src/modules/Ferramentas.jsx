import { useState } from 'react';
import { Numero, Selecao, Texto } from '../components/Comum.jsx';
import { CATEGORIAS, INTERVALOS, SITUACOES, novaFerramenta, precisaAtencao, proximaRevisao, resumo, revisaoVencida } from '../services/ferramentas.js';
import { dataBR, hoje, numeroValido, reais, semAcento } from '../services/formato.js';
import { useColecao } from '../services/armazenamento.js';
import { trocar } from '../services/rota.js';

export default function Ferramentas({ parte }) {
  const { lista, salvar, excluir } = useColecao('ferramentas');
  if (!parte) return <ListaFerramentas lista={lista} />;
  const existente = lista.find((f) => f.id === parte);
  if (parte !== 'nova' && !existente) {
    return <p>Esta ferramenta não está neste aparelho. <a href="#/ferramentas">Ver minhas ferramentas</a></p>;
  }
  return <Editor key={parte} existente={existente} salvar={salvar} excluir={excluir} />;
}

const FILTROS = ['Todas', 'Atenção', 'Emprestadas'];

function ListaFerramentas({ lista }) {
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('Todas');
  const r = resumo(lista);
  const visiveis = lista
    .filter((f) => semAcento(f.nome).includes(semAcento(busca)))
    .filter((f) => filtro === 'Todas' || (filtro === 'Atenção' ? precisaAtencao(f) : f.situacao === 'Emprestada'))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  return (
    <>
      <p className="apoio">Saiba o que você tem, com quem está e quando revisar.</p>
      <a className="botao largo" href="#/ferramentas/nova">Cadastrar ferramenta</a>
      {lista.length === 0 ? (
        <p className="vazio">Comece pela ferramenta que você mais usa.</p>
      ) : (
        <>
          <p className="resumo">
            <strong>{r.quantidade} {r.quantidade === 1 ? 'ferramenta' : 'ferramentas'}</strong>
            {r.valor > 0 && <> no valor de <strong>{reais(r.valor)}</strong></>}
            {r.atencao > 0 && <>. <strong className="alerta">{r.atencao} {r.atencao === 1 ? 'pede' : 'pedem'} atenção</strong></>}
          </p>
          <Texto rotulo="Procurar" type="search" valor={busca} aoMudar={setBusca} />
          <Filtros opcoes={FILTROS} valor={filtro} aoMudar={setFiltro} />
          {visiveis.length === 0 && <p className="vazio">Nenhuma ferramenta neste filtro.</p>}
          <ul className="registros">
            {visiveis.map((f) => (
              <li key={f.id}>
                <a href={`#/ferramentas/${encodeURIComponent(f.id)}`}>
                  <span>
                    <strong>{f.nome}</strong>
                    {f.situacao === 'Emprestada' && f.comQuem ? `Emprestada para ${f.comQuem}` : f.situacao}
                    {proximaRevisao(f) && !revisaoVencida(f) && `, revisão em ${dataBR(proximaRevisao(f))}`}
                  </span>
                  {precisaAtencao(f) && <b className="selo">{f.situacao === 'Precisa de conserto' ? 'Consertar' : 'Revisar'}</b>}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

export function Filtros({ opcoes, valor, aoMudar }) {
  return (
    <div className="filtros" role="group" aria-label="Filtrar">
      {opcoes.map((o) => (
        <button key={o} type="button" aria-pressed={o === valor} onClick={() => aoMudar(o)}>{o}</button>
      ))}
    </div>
  );
}

function Editor({ existente, salvar, excluir }) {
  const [f, setF] = useState(() => existente ?? novaFerramenta());
  const [erro, setErro] = useState('');
  const mudar = (campo) => (valor) => setF((a) => ({ ...a, [campo]: valor }));

  const guardar = (e) => {
    e.preventDefault();
    if (!f.nome.trim()) return setErro('Escreva o nome da ferramenta.');
    if (!numeroValido(f.valor)) return setErro('Corrija o valor pago.');
    if (f.intervalo && !f.ultimaRevisao) return setErro('Informe a data da última revisão para receber o aviso.');
    const pronta = { ...f, nome: f.nome.trim(), comQuem: f.situacao === 'Emprestada' ? f.comQuem.trim() : '' };
    if (salvar(pronta)) trocar('ferramentas');
    return undefined;
  };
  const apagar = () => {
    if (window.confirm(`Excluir “${existente.nome}”? Não dá para desfazer.`) && excluir(f.id)) trocar('ferramentas');
  };

  return (
    <form onSubmit={guardar} noValidate>
      {existente && revisaoVencida(existente) && (
        <div className="faixa atencao">
          <h2>Revisão vencida em {dataBR(proximaRevisao(existente))}</h2>
          <button type="button" className="botao" onClick={() => salvar({ ...existente, ultimaRevisao: hoje() }) && trocar('ferramentas')}>
            Revisei hoje
          </button>
        </div>
      )}
      <Texto rotulo="Nome da ferramenta" valor={f.nome} aoMudar={mudar('nome')} placeholder="Ex.: furadeira de impacto" />
      <div className="dupla">
        <Selecao rotulo="Tipo" valor={f.categoria} aoMudar={mudar('categoria')} opcoes={CATEGORIAS} />
        <Selecao rotulo="Situação" valor={f.situacao} aoMudar={mudar('situacao')} opcoes={SITUACOES} />
      </div>
      {f.situacao === 'Emprestada' && <Texto rotulo="Está com quem?" valor={f.comQuem} aoMudar={mudar('comQuem')} />}
      <Numero rotulo="Valor pago (R$), se souber" valor={f.valor} aoMudar={mudar('valor')} placeholder="0,00" />
      <div className="dupla">
        <Selecao rotulo="Aviso de revisão" valor={f.intervalo} aoMudar={mudar('intervalo')} opcoes={INTERVALOS} />
        {f.intervalo && <Texto rotulo="Última revisão" type="date" max={hoje()} valor={f.ultimaRevisao} aoMudar={mudar('ultimaRevisao')} />}
      </div>
      <Texto rotulo="Observações" linhas={3} valor={f.observacoes} aoMudar={mudar('observacoes')} placeholder="Ex.: marca, número de série, defeito" />
      {erro && <p className="erro" role="alert">{erro}</p>}
      <button type="submit" className="botao largo">Salvar ferramenta</button>
      {existente && <button type="button" className="botao perigo largo" onClick={apagar}>Excluir</button>}
    </form>
  );
}
