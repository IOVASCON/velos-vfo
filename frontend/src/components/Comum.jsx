import { useId } from 'react';
import { numeroValido } from '../services/formato.js';

export function Campo({ rotulo, dica, erro, children }) {
  const id = useId();
  return (
    <div className="campo">
      <label htmlFor={id}>{rotulo}</label>
      {children(id)}
      {dica && !erro && <small>{dica}</small>}
      {erro && <small className="erro" role="alert">{erro}</small>}
    </div>
  );
}

export function Texto({ rotulo, valor, aoMudar, dica, erro, linhas, ...resto }) {
  return (
    <Campo rotulo={rotulo} dica={dica} erro={erro}>
      {(id) =>
        linhas ? (
          <textarea id={id} rows={linhas} value={valor} onChange={(e) => aoMudar(e.target.value)} {...resto} />
        ) : (
          <input id={id} value={valor} onChange={(e) => aoMudar(e.target.value)} {...resto} />
        )
      }
    </Campo>
  );
}

export function Numero(props) {
  return <Texto inputMode="decimal" autoComplete="off" {...props} erro={numeroValido(props.valor) ? '' : 'Use só números. Ex.: 150,00'} />;
}

export function Selecao({ rotulo, valor, aoMudar, opcoes }) {
  return (
    <Campo rotulo={rotulo}>
      {(id) => (
        <select id={id} value={valor} onChange={(e) => aoMudar(e.target.value)}>
          {opcoes.map((o) => {
            const [v, t] = Array.isArray(o) ? o : [o, o];
            return <option key={v} value={v}>{t}</option>;
          })}
        </select>
      )}
    </Campo>
  );
}

// Botões de escolha: uma opção (radio) ou várias (checkbox).
export function Escolhas({ legenda, opcoes, valor, aoMudar, varias = false, linha = false }) {
  const nome = useId();
  const marcado = (o) => (varias ? valor.includes(o) : valor === o);
  const mudar = (o) => aoMudar(varias ? (marcado(o) ? valor.filter((x) => x !== o) : [...valor, o]) : o);
  return (
    <fieldset className={linha ? 'escolhas em-linha' : 'escolhas'}>
      <legend>{legenda}</legend>
      <div>
        {opcoes.map((o) => (
          <label key={o} className={marcado(o) ? 'marcada' : ''}>
            <input type={varias ? 'checkbox' : 'radio'} name={nome} checked={marcado(o)} onChange={() => mudar(o)} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export const Lista = ({ itens }) => <ul className="lista">{itens.map((i) => <li key={i}>{i}</li>)}</ul>;

export const Aviso = ({ children }) => <p className="aviso-status" role="status">{children}</p>;
