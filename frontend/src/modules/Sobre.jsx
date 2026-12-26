import { useRef, useState } from 'react';
import { Aviso } from '../components/Comum.jsx';
import { exportarBackup, importarBackup } from '../services/armazenamento.js';
import { baixar } from '../services/compartilhar.js';
import { hoje } from '../services/formato.js';
import { instalar, usePodeInstalar } from '../services/pwa.js';

export default function Sobre() {
  const [aviso, setAviso] = useState('');
  const arquivo = useRef(null);
  const podeInstalar = usePodeInstalar();

  const restaurar = async (e) => {
    const escolhido = e.target.files[0];
    e.target.value = '';
    if (!escolhido) return;
    try {
      const n = importarBackup(await escolhido.text());
      setAviso(`Cópia restaurada: ${n} ${n === 1 ? 'registro' : 'registros'}.`);
    } catch (erro) {
      setAviso(erro.message);
    }
  };

  return (
    <>
      <p className="apoio">O VFO é um aplicativo gratuito para jovens adultos que estão começando na construção civil em Ponta Grossa, Paraná.</p>

      <section className="faixa">
        <h2>Duas iniciativas que se completam</h2>
        <p><strong>O aplicativo é a atividade extensionista:</strong> tecnologia feita para a comunidade usar, aprender e organizar o próprio trabalho.</p>
        <p><strong>A doação de ferramentas é a ação social da Velos Construtora:</strong> complementar e sujeita à disponibilidade e à avaliação técnica.</p>
      </section>

      <h2>Seus dados</h2>
      <p>Orçamentos, ferramentas e avaliações ficam somente neste aparelho. Ninguém mais os vê. Se você limpar os dados do navegador ou trocar de celular, eles se perdem: guarde uma cópia.</p>
      <div className="acoes">
        <button type="button" className="botao" onClick={() => { baixar(`vfo_copia_${hoje()}.json`, exportarBackup(), 'application/json'); setAviso('Cópia gerada. Procure na pasta de downloads.'); }}>Guardar cópia</button>
        <button type="button" className="botao claro" onClick={() => arquivo.current.click()}>Restaurar cópia</button>
        <input ref={arquivo} type="file" accept=".json,application/json" hidden onChange={restaurar} />
      </div>
      <Aviso>{aviso}</Aviso>

      <h2>Instalar no celular</h2>
      {podeInstalar && <button type="button" className="botao largo" onClick={instalar}>Instalar o VFO neste aparelho</button>}
      <p><strong>Android:</strong> no Chrome, abra o menu de três pontos e toque em “Instalar app” ou “Adicionar à tela inicial”.</p>
      <p><strong>iPhone:</strong> no Safari, toque em Compartilhar e em “Adicionar à Tela de Início”.</p>
      <p>Depois de aberto uma vez com internet, o VFO também funciona sem conexão.</p>

      <h2>Projeto</h2>
      <dl className="normas">
        <div><dt>Autor</dt><dd>Izairton Oliveira de Vasconcelos</dd></div>
        <div><dt>Curso</dt><dd>Bacharelado em Ciência da Computação, 5º período, GRAN Faculdade</dd></div>
        <div><dt>Atividade</dt><dd>Atividade Extensionista 5 – TI</dd></div>
        <div><dt>Parceira</dt><dd>Velos Construtora, Ponta Grossa – PR</dd></div>
        <div><dt>ODS</dt><dd>12, Consumo e Produção Responsáveis, Meta 12.5</dd></div>
        <div><dt>Código</dt><dd><a href="https://github.com/IOVASCON/velos-vfo" target="_blank" rel="noreferrer">github.com/IOVASCON/velos-vfo</a></dd></div>
        <div><dt>Versão</dt><dd>1.0.1</dd></div>
      </dl>
    </>
  );
}
