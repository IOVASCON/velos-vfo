import Icone from '../components/Icone.jsx';
import { usePodeInstalar, instalar } from '../services/pwa.js';

const CARTOES = [
  ['orcamento', 'Meu orçamento', 'Calcule o preço do serviço'],
  ['ferramentas', 'Minhas ferramentas', 'Controle o que é seu'],
  ['doacoes', 'Doações', 'Veja o que a Velos oferece'],
  ['guia', 'Guia de ferramentas', 'Para que serve e como cuidar'],
  ['seguro', 'Trabalho seguro', 'Confira antes de começar'],
  ['sustentabilidade', 'Sustentabilidade', 'Conserte, reutilize, recicle'],
];

export default function Inicio() {
  const podeInstalar = usePodeInstalar();
  return (
    <>
      <h1>Olá, profissional!</h1>
      <p className="apoio">O que vamos fazer hoje?</p>
      <nav className="cartoes" aria-label="Módulos">
        {CARTOES.map(([rota, nome, texto]) => (
          <a key={rota} href={`#/${rota}`}>
            <Icone nome={rota} tamanho={34} />
            <strong>{nome}</strong>
            <span>{texto}</span>
          </a>
        ))}
      </nav>
      {podeInstalar && (
        <button type="button" className="botao largo" onClick={instalar}>Instalar o VFO neste aparelho</button>
      )}
      <section className="faixa">
        <h2>Uma ferramenta, uma oportunidade.</h2>
        <p>Reutilizar é preservar o meio ambiente e ajudar a construir novos caminhos profissionais.</p>
      </section>
      <a className="atalho" href="#/avaliacao">
        <Icone nome="avaliar" />
        <span><strong>Avaliar o aplicativo</strong>Leva dois minutos e não pede seu nome</span>
      </a>
      <p className="rodape">Projeto Extensionista – GRAN Faculdade</p>
    </>
  );
}
