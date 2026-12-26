import { useState } from 'react';
import { CONFERENCIA, EMERGENCIA, LINK_NORMAS, NORMAS, TEMAS } from '../assets/conteudo/seguranca.js';
import Icone from '../components/Icone.jsx';
import { Escolhas, Lista } from '../components/Comum.jsx';

export default function Seguro() {
  const [feitos, setFeitos] = useState([]);
  const faltam = CONFERENCIA.length - feitos.length;
  return (
    <>
      <div className="emergencia">
        {EMERGENCIA.map((e) => (
          <a key={e.numero} href={`tel:${e.numero}`}>
            <Icone nome="telefone" /><span><strong>{e.nome} {e.numero}</strong>{e.quando}</span>
          </a>
        ))}
      </div>
      <Escolhas legenda="Antes de começar o serviço" varias opcoes={CONFERENCIA} valor={feitos} aoMudar={setFeitos} />
      <p className={faltam ? 'faixa atencao' : 'faixa'} role="status">
        {faltam ? `${faltam === 1 ? 'Falta 1 item' : `Faltam ${faltam} itens`}. Só comece com tudo conferido.` : 'Tudo conferido. Bom trabalho!'}
      </p>
      <h2>Aprenda mais</h2>
      {TEMAS.map((t) => (
        <details key={t.titulo}><summary>{t.titulo}</summary><Lista itens={t.itens} /></details>
      ))}
      <h2>Normas que valem na obra</h2>
      <dl className="normas">{NORMAS.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
      <p><a href={LINK_NORMAS} target="_blank" rel="noreferrer">Ler as normas no site do Ministério do Trabalho</a></p>
      <p className="nota">Conteúdo educativo. Não substitui os treinamentos obrigatórios nem a orientação de um profissional de segurança do trabalho.</p>
    </>
  );
}
