import Icone from '../components/Icone.jsx';
import { FERRAMENTAS } from '../assets/conteudo/guia.js';

const ITENS = [
  ['guia', 'Guia de ferramentas', `${FERRAMENTAS.length} fichas com uso, conservação e segurança`],
  ['seguro', 'Trabalho seguro', 'Conferência antes do serviço, emergência e normas'],
  ['sustentabilidade', 'Sustentabilidade', 'Consertar, doar ou descartar, e separação de resíduos'],
];
export default function Aprender() {
  return ITENS.map(([rota, nome, texto]) => (
    <a className="atalho" key={rota} href={`#/${rota}`}>
      <Icone nome={rota} tamanho={30} /><span><strong>{nome}</strong>{texto}</span>
    </a>
  ));
}
