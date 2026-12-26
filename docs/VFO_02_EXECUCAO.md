# VFO-02 – Aplicativo completo, versão 1.0.0

Esta carga reúne as etapas VFO-02 a VFO-07 do roteiro: identidade visual, orçamento, ferramentas, guia, sustentabilidade, doações e PWA. Acrescenta a avaliação dos participantes, usada para relatar os resultados.

## Comandos (terminal do VS Code, na raiz velos-vfo)

```powershell
cd frontend
node --version      # precisa ser 20.19 ou mais nova da linha 20, ou 22.12 em diante
npm ci              # instala as versões exatas do package-lock.json
npm test            # 11 testes
npm run build       # gera a pasta frontend/dist
npm run dev         # abre em http://localhost:5175
```

Para testar no celular antes de publicar, use a mesma rede Wi-Fi e abra o endereço "Network" que o `npm run dev` mostra. A instalação e o uso sem internet só funcionam depois da publicação (https) ou no próprio computador com `npm run preview`.

## Publicar um equipamento para doação

Edite `frontend/public/dados/doacoes.json`. Publique somente o que a Velos autorizou e avaliou.

```json
{
  "atualizadoEm": "2027-01-05",
  "contatoWhatsApp": "55DDDNUMERO",
  "equipamentos": [
    { "nome": "Nome do equipamento", "situacao": "Disponível", "condicao": "Condição verificada na avaliação técnica" }
  ]
}
```

- `situacao`: `Disponível`, `Reservado` ou `Entregue`.
- `contatoWhatsApp`: só números, com 55 e DDD. Vazio, o botão "Tenho interesse" não aparece.

## Onde ficam os dados

Orçamentos, ferramentas e avaliações ficam no navegador de cada aparelho. Não há servidor nem banco de dados. A cópia de segurança está na tela Sobre.
