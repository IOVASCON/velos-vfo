import { useEffect, useRef } from 'react';
import Icone from './components/Icone.jsx';
import { useRota } from './services/rota.js';
import Inicio from './modules/Inicio.jsx';
import Orcamento from './modules/Orcamento.jsx';
import Ferramentas from './modules/Ferramentas.jsx';
import Doacoes from './modules/Doacoes.jsx';
import Guia from './modules/Guia.jsx';
import Seguro from './modules/Seguro.jsx';
import Sustentabilidade from './modules/Sustentabilidade.jsx';
import Aprender from './modules/Aprender.jsx';
import Avaliacao from './modules/Avaliacao.jsx';
import Sobre from './modules/Sobre.jsx';

const MODULOS = {
  orcamento: ['Meu orçamento', Orcamento],
  ferramentas: ['Minhas ferramentas', Ferramentas],
  doacoes: ['Doações', Doacoes],
  guia: ['Guia de ferramentas', Guia],
  seguro: ['Trabalho seguro', Seguro],
  sustentabilidade: ['Sustentabilidade', Sustentabilidade],
  aprender: ['Aprender', Aprender],
  avaliacao: ['Avaliar o aplicativo', Avaliacao],
  sobre: ['Sobre o VFO', Sobre],
};
const APRENDER = ['aprender', 'guia', 'seguro', 'sustentabilidade'];
const ABAS = [['', 'inicio', 'Início'], ['aprender', 'guia', 'Aprender'], ['sobre', 'sobre', 'Sobre']];

export default function App() {
  const { modulo, parte } = useRota();
  const principal = useRef(null);
  const primeira = useRef(true);
  const [titulo, Tela] = MODULOS[modulo] ?? ['', null];
  const aba = APRENDER.includes(modulo) ? 'aprender' : modulo === 'sobre' ? 'sobre' : '';

  useEffect(() => {
    document.title = titulo ? `${titulo} – VFO` : 'VFO – Velos Ferramentas de Oportunidade';
    window.scrollTo(0, 0);
    if (primeira.current) primeira.current = false;
    else principal.current?.focus({ preventScroll: true });
  }, [modulo, parte, titulo]);

  return (
    <div className="app">
      {Tela ? (
        <header className="topo interno">
          <a href={parte ? `#/${modulo}` : '#/'} aria-label="Voltar"><Icone nome="voltar" /></a>
          <h1>{titulo}</h1>
        </header>
      ) : (
        <header className="topo capa">
          <img src="./favicon.svg" alt="" width="52" height="52" />
          <div>
            <p className="marca">VFO</p>
            <p>Velos Ferramentas de Oportunidade</p>
            <small>Tecnologia que constrói oportunidades.</small>
          </div>
        </header>
      )}
      <main ref={principal} tabIndex={-1}>{Tela ? <Tela parte={parte} /> : <Inicio />}</main>
      <nav className="abas" aria-label="Principal">
        {ABAS.map(([rota, icone, nome]) => (
          <a key={nome} href={`#/${rota}`} aria-current={aba === rota ? 'page' : undefined}>
            <Icone nome={icone} /><span>{nome}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
