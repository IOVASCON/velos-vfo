import { useState } from 'react';
import { FERRAMENTAS, TIPOS } from '../assets/conteudo/guia.js';
import { Lista, Texto } from '../components/Comum.jsx';
import { semAcento } from '../services/formato.js';
import { Filtros } from './Ferramentas.jsx';

export default function Guia({ parte }) {
  const [busca, setBusca] = useState('');
  const [tipo, setTipo] = useState('Todas');
  const escolhida = FERRAMENTAS.find((f) => f.id === parte);
  if (escolhida) return <Ficha f={escolhida} />;
  const visiveis = FERRAMENTAS
    .filter((f) => tipo === 'Todas' || f.tipo === tipo)
    .filter((f) => semAcento(`${f.nome} ${f.uso}`).includes(semAcento(busca)))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  return (
    <>
      <Texto rotulo="Procurar" type="search" valor={busca} aoMudar={setBusca} placeholder="Ex.: furar, medir, serra" />
      <Filtros opcoes={TIPOS} valor={tipo} aoMudar={setTipo} />
      {visiveis.length === 0 && <p className="vazio">Nada encontrado. Tente outra palavra.</p>}
      <ul className="registros">
        {visiveis.map((f) => (
          <li key={f.id}><a href={`#/guia/${f.id}`}><span><strong>{f.nome}</strong>{f.uso}</span></a></li>
        ))}
      </ul>
    </>
  );
}

function Ficha({ f }) {
  return (
    <article className="ficha">
      <h2 className="nome">{f.nome}</h2>
      <p className="apoio">{f.uso}</p>
      {f.seguranca.length > 0 && <section className="faixa atencao"><h2>Segurança</h2><Lista itens={f.seguranca} /></section>}
      {f.epi.length > 0 && <><h2>Proteção recomendada</h2><Lista itens={f.epi} /></>}
      <h2>Como usar</h2><Lista itens={f.como} />
      <h2>Como conservar</h2><Lista itens={f.cuidados} />
      <p className="nota">Orientação geral. Siga sempre o manual do fabricante e as normas de segurança.</p>
    </article>
  );
}
