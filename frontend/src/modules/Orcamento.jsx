import { useEffect, useState } from 'react';
import Icone from '../components/Icone.jsx';
import { Aviso, Numero, Texto } from '../components/Comum.jsx';
import { GRUPOS, calcular, novoItem, novoOrcamento, orcamentoExemplo, textoCliente, textoDetalhado, totalItem } from '../services/calculo.js';
import { dataBR, numeroValido, reais, novoId, hoje } from '../services/formato.js';
import { gravar, ler, useColecao } from '../services/armazenamento.js';
import { compartilhar } from '../services/compartilhar.js';
import { ir, trocar } from '../services/rota.js';

export default function Orcamento({ parte }) {
  const { lista, salvar, excluir } = useColecao('orcamentos');
  if (!parte) return <ListaOrcamentos lista={lista} />;
  const existente = lista.find((o) => o.id === parte);
  if (parte !== 'novo' && !existente) {
    return <p>Este orçamento não está neste aparelho. <a href="#/orcamento">Ver meus orçamentos</a></p>;
  }
  return <Editor key={parte} existente={existente} salvar={salvar} excluir={excluir} />;
}

function ListaOrcamentos({ lista }) {
  const temRascunho = Boolean(ler('rascunho', null));
  return (
    <>
      <p className="apoio">Some mão de obra, materiais e despesas e chegue ao preço do serviço.</p>
      <a className="botao largo" href="#/orcamento/novo">{temRascunho ? 'Continuar o orçamento não salvo' : 'Fazer um orçamento'}</a>
      {lista.length === 0 ? (
        <p className="vazio">Os orçamentos que você salvar aparecem aqui.</p>
      ) : (
        <ul className="registros">
          {lista.map((o) => (
            <li key={o.id}>
              <a href={`#/orcamento/${encodeURIComponent(o.id)}`}>
                <span><strong>{o.servico}</strong>{[o.cliente, dataBR(o.data)].filter(Boolean).join(', ')}</span>
                <b className="valor">{reais(calcular(o).total)}</b>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Editor({ existente, salvar, excluir }) {
  const [o, setO] = useState(() => existente ?? ler('rascunho', null) ?? novoOrcamento());
  const [mudou, setMudou] = useState(false);
  const [aviso, setAviso] = useState('');
  const [erro, setErro] = useState('');

  // O orçamento novo fica guardado enquanto é digitado: sair da tela não perde nada.
  useEffect(() => {
    if (!existente && mudou) gravar('rascunho', o);
  }, [o, mudou, existente]);

  const mudar = (campos) => {
    setO((a) => ({ ...a, ...campos }));
    setMudou(true);
    setAviso('');
  };
  const mudarItem = (grupo, id, campos) => mudar({ [grupo]: o[grupo].map((i) => (i.id === id ? { ...i, ...campos } : i)) });
  const c = calcular(o);
  const numerosOk = [o.acrescimo, o.validadeDias, ...GRUPOS.flatMap(({ chave }) => o[chave].flatMap((i) => [i.quantidade, i.valor]))].every(numeroValido);

  const guardar = () => {
    if (!o.servico.trim()) return setErro('Escreva qual é o serviço para salvar.');
    if (!numerosOk) return setErro('Corrija os valores marcados em vermelho.');
    if (c.total === 0) return setErro('Preencha pelo menos um valor para salvar.');
    setErro('');
    if (!salvar({ ...o, servico: o.servico.trim() })) return undefined;
    setMudou(false);
    if (existente) return setAviso('Orçamento salvo.');
    gravar('rascunho', null);
    return trocar(`orcamento/${encodeURIComponent(o.id)}`);
  };
  const enviar = async (texto) => {
    if (!numerosOk || c.total === 0) return setErro('Confira os valores antes de enviar.');
    setErro('');
    return setAviso(await compartilhar('Orçamento', texto));
  };
  const duplicar = () => {
    const copia = { ...o, id: novoId(), data: hoje(), servico: `${o.servico} (cópia)` };
    if (salvar(copia)) ir(`orcamento/${encodeURIComponent(copia.id)}`);
  };
  const apagar = () => {
    if (window.confirm('Excluir este orçamento? Não dá para desfazer.') && excluir(o.id)) trocar('orcamento');
  };
  const recomecar = () => {
    if (mudou && !window.confirm('Apagar o que foi digitado?')) return;
    gravar('rascunho', null);
    setO(novoOrcamento());
    setMudou(false);
  };

  return (
    <div className="com-total">
      {!existente && (
        <div className="acoes">
          <button type="button" className="botao claro" onClick={() => {
            if (!mudou || window.confirm('Trocar o que foi digitado pelo exemplo?')) mudar(orcamentoExemplo());
          }}>Ver um exemplo</button>
          <button type="button" className="botao claro" onClick={recomecar}>Limpar</button>
        </div>
      )}
      <Texto rotulo="Serviço" valor={o.servico} aoMudar={(servico) => mudar({ servico })} placeholder="Ex.: pintura de um quarto" />
      <div className="dupla">
        <Texto rotulo="Cliente" valor={o.cliente} aoMudar={(cliente) => mudar({ cliente })} />
        <Texto rotulo="Data" type="date" valor={o.data} aoMudar={(data) => mudar({ data })} />
      </div>

      {GRUPOS.map(({ chave, titulo, exemplo, unidade }) => (
        <section className="grupo" key={chave}>
          <h2><span>{titulo}</span><span className="valor">{reais(c[chave])}</span></h2>
          {o[chave].map((item, n) => (
            <div className="item" key={item.id}>
              <Texto rotulo="Descrição" valor={item.descricao} placeholder={exemplo} aoMudar={(descricao) => mudarItem(chave, item.id, { descricao })} />
              <div className="linha-item">
                <Numero rotulo={unidade} valor={item.quantidade} aoMudar={(quantidade) => mudarItem(chave, item.id, { quantidade })} />
                <Numero rotulo="Valor (R$)" valor={item.valor} placeholder="0,00" aoMudar={(valor) => mudarItem(chave, item.id, { valor })} />
                <div className="soma"><small>Soma</small><b className="valor">{reais(totalItem(item))}</b></div>
              </div>
              {o[chave].length > 1 && (
                <button type="button" className="remover" onClick={() => mudar({ [chave]: o[chave].filter((i) => i.id !== item.id) })}>
                  Remover item {n + 1}
                </button>
              )}
            </div>
          ))}
          <button type="button" className="adicionar" onClick={() => mudar({ [chave]: [...o[chave], novoItem()] })}>
            <Icone nome="mais" tamanho={20} /> Adicionar em {titulo.toLowerCase()}
          </button>
        </section>
      ))}

      <section className="grupo">
        <h2><span>Preço final</span></h2>
        <Numero rotulo="Acréscimo sobre o custo (%)" valor={o.acrescimo} aoMudar={(acrescimo) => mudar({ acrescimo })} dica="Cobre lucro, desgaste das ferramentas e imprevistos." />
        <div className="dupla">
          <Texto rotulo="Prazo do serviço" valor={o.prazo} placeholder="Ex.: 3 dias" aoMudar={(prazo) => mudar({ prazo })} />
          <Numero rotulo="Validade (dias)" valor={o.validadeDias} aoMudar={(validadeDias) => mudar({ validadeDias })} />
        </div>
        <dl className="conta">
          <div><dt>Custo</dt><dd>{reais(c.custo)}</dd></div>
          <div><dt>Acréscimo</dt><dd>{reais(c.acrescimo)}</dd></div>
          <div className="final"><dt>Valor do orçamento</dt><dd>{reais(c.total)}</dd></div>
        </dl>
        <p className="nota">Cálculo simplificado e educativo. Impostos, taxas e desgaste das ferramentas não entram sozinhos: considere-os no acréscimo.</p>
      </section>

      <div className="acoes">
        <button type="button" className="botao claro" onClick={() => enviar(textoCliente(o))}>Enviar ao cliente</button>
        <button type="button" className="botao claro" onClick={() => enviar(textoDetalhado(o))}>Enviar com detalhes</button>
      </div>
      <p className="nota">“Enviar ao cliente” mostra só o que está incluído e o valor total. “Com detalhes” mostra também seus custos.</p>
      {existente && (
        <div className="acoes">
          {!mudou && <button type="button" className="botao claro" onClick={duplicar}>Fazer uma cópia</button>}
          <button type="button" className="botao perigo" onClick={apagar}>Excluir</button>
        </div>
      )}

      <div className="barra-total">
        <div>
          {erro ? <p className="erro" role="alert">{erro}</p> : <Aviso>{aviso || 'Valor do orçamento'}</Aviso>}
          <b className="valor">{reais(c.total)}</b>
        </div>
        <button type="button" className="botao" onClick={guardar}>Salvar</button>
      </div>
    </div>
  );
}
