# Execução local

O ambiente virtual Python da bancada é preservado. Python executa cargas de apoio; Node.js e npm executam o frontend.

Na raiz velos-vfo, após homologar a carga VFO-01:

```powershell
node --version
npm.cmd --version
npm.cmd --prefix frontend install
npm.cmd --prefix frontend run build
npm.cmd --prefix frontend run dev
```

Acesse http://localhost:5175/. Mantenha o terminal de desenvolvimento aberto.
A porta é exclusiva e estrita: se ocupada, o Vite deve interromper sem escolher outra.
O primeiro npm install criará package-lock.json. Preservar e versionar o lockfile após auditoria; nas instalações posteriores, usar npm ci.

Não há servidor backend nesta etapa. A PWA será implementada e homologada em etapa posterior.
Não publicar nem efetuar commit automático.
