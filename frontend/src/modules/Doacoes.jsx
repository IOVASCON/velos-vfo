import { useEffect, useState } from 'react';
import { dataBR } from '../services/formato.js';

export default function Doacoes() {
  const [estado, setEstado] = useState({ fase: 'carregando' });
  useEffect(() => {
    let ativo = true;
    fetch('./dados/doacoes.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('indisponível'))))
      .then((dados) => ativo && setEstado({ fase: 'pronto', dados }))
      .catch(() => ativo && setEstado({ fase: 'erro' }));
    return () => { ativo = false; };
  }, []);

  return (
    <>
      <p className="apoio">Máquinas e ferramentas que a Velos Construtora não usa mais podem ajudar alguém a começar.</p>
      {estado.fase === 'carregando' && <p>Carregando a lista…</p>}
      {estado.fase === 'erro' && <p className="vazio">Não foi possível carregar a lista. Verifique a internet e abra esta tela de novo.</p>}
      {estado.fase === 'pronto' && <Equipamentos {...estado.dados} />}
      <h2>Como funciona</h2>
      <ol className="passos">
        <li>A Velos separa equipamentos que ainda podem ser reutilizados.</li>
        <li>Cada um passa por avaliação técnica. O que não estiver seguro não é doado.</li>
        <li>Depois de autorizado, o equipamento aparece nesta lista.</li>
        <li>O interessado combina a retirada com a Velos, sem pagar nada.</li>
      </ol>
      <section className="faixa">
        <h2>De quem é cada parte</h2>
        <p>A doação é uma ação social da Velos Construtora e depende de haver equipamentos. O aplicativo é a atividade extensionista de tecnologia e funciona para todos, com ou sem doações.</p>
      </section>
    </>
  );
}

function Equipamentos({ equipamentos = [], atualizadoEm, contatoWhatsApp }) {
  const numero = String(contatoWhatsApp ?? '').replace(/\D/g, '');
  if (!equipamentos.length) {
    return <p className="vazio">Nenhum equipamento disponível no momento. Enquanto isso, use as outras ferramentas do aplicativo.</p>;
  }
  return (
    <>
      <ul className="equipamentos">
        {equipamentos.map((e) => (
          <li key={e.nome}>
            <h3>{e.nome}</h3>
            <b className={e.situacao === 'Disponível' ? 'selo bom' : 'selo'}>{e.situacao}</b>
            {e.condicao && <p>{e.condicao}</p>}
            {numero && e.situacao === 'Disponível' && (
              <a className="botao claro" target="_blank" rel="noreferrer" href={`https://wa.me/${numero}?text=${encodeURIComponent(`Olá! Vi no aplicativo VFO: ${e.nome}. Tenho interesse na doação.`)}`}>
                Tenho interesse
              </a>
            )}
          </li>
        ))}
      </ul>
      {atualizadoEm && <p className="nota">Lista atualizada em {dataBR(atualizadoEm)}.</p>}
    </>
  );
}
