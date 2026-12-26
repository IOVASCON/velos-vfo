import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// Arquivos da pasta public que também precisam funcionar sem internet.
const PUBLICOS = [
  'manifest.webmanifest',
  'favicon.svg',
  'icone-192.png',
  'icone-512.png',
  'icone-mascara-512.png',
  'apple-touch-icon.png',
  'dados/doacoes.json',
];

// Gera o sw.js na compilação, já com a lista exata dos arquivos produzidos.
function serviceWorkerVFO() {
  return {
    name: 'vfo-service-worker',
    apply: 'build',
    enforce: 'post',
    generateBundle(_opcoes, pacote) {
      const gerados = Object.keys(pacote).filter((n) => !n.endsWith('.html') && !n.endsWith('.map'));
      const lista = ['./', ...gerados, ...PUBLICOS];
      const resumo = createHash('sha256').update(lista.join('|'));
      for (const nome of PUBLICOS) resumo.update(readFileSync(new URL(`./public/${nome}`, import.meta.url)));
      resumo.update(readFileSync(new URL('./index.html', import.meta.url)));
      const modelo = readFileSync(new URL('./sw.modelo.js', import.meta.url), 'utf8');
      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: modelo
          .replace('__VERSAO__', resumo.digest('hex').slice(0, 12))
          .replace('/*__ARQUIVOS__*/[]', JSON.stringify(lista)),
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), serviceWorkerVFO()],
  // host: true permite abrir pelo celular na mesma rede Wi-Fi.
  server: { port: 5175, strictPort: true, host: true },
  preview: { port: 5175, strictPort: true, host: true },
});
