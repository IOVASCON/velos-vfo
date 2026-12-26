import { useState } from 'react';
import { CONSERVACAO, PERGUNTAS, RESIDUOS, decidir } from '../assets/conteudo/sustentabilidade.js';
import { Escolhas, Lista } from '../components/Comum.jsx';

export default function Sustentabilidade() {
  const [r, setR] = useState({});
  const resultado = decidir(r);
  return (
    <>
      <p className="apoio">Ferramenta bem cuidada dura mais, economiza dinheiro e gera menos lixo.</p>
      <h2>Consertar, doar ou descartar?</h2>
      <p>Pense numa ferramenta sua e responda.</p>
      {PERGUNTAS.map((p) => (
        <Escolhas key={p.id} linha legenda={p.texto} opcoes={['Sim', 'Não']} valor={p.id in r ? (r[p.id] ? 'Sim' : 'Não') : ''} aoMudar={(v) => setR({ ...r, [p.id]: v === 'Sim' })} />
      ))}
      <div role="status">
        {resultado ? (
          <section className="faixa"><h2>{resultado.titulo}</h2><p>{resultado.texto}</p></section>
        ) : (
          <p className="nota">Responda às {PERGUNTAS.length} perguntas para ver a sugestão.</p>
        )}
      </div>
      <h2>Faça durar mais</h2>
      <Lista itens={CONSERVACAO} />
      <h2>Separe os resíduos da obra</h2>
      <p>A Resolução Conama 307/2002 divide os resíduos da construção em quatro classes.</p>
      {RESIDUOS.map((x) => (
        <details key={x.classe}><summary>{x.classe}</summary><p>{x.oque}.</p><p><strong>{x.destino}</strong></p></details>
      ))}
      <p className="nota">Consulte a prefeitura sobre os pontos de entrega da sua cidade.</p>
      <section className="faixa">
        <h2>ODS 12, Meta 12.5</h2>
        <p>Até 2030, reduzir substancialmente a geração de resíduos por meio da prevenção, redução, reciclagem e reuso.</p>
      </section>
    </>
  );
}
