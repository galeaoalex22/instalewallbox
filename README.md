# Guia Visual Instale seu Wallbox

Landing page estática preparada para GitHub e Vercel.

## Configuração antes da publicação

Abra `config.js` e preencha:

- `checkoutBasico`: link do checkout de R$ 19,90;
- `checkoutCompleto`: link do checkout de R$ 24,90;
- `metaPixelId`: ID do Pixel da Meta.

Enquanto os links estiverem vazios, os botões de compra exibem um aviso de configuração pendente.

## Publicar na Vercel

1. Envie esta pasta para um repositório do GitHub.
2. Na Vercel, escolha **Add New > Project**.
3. Importe o repositório.
4. Em Framework Preset, selecione **Other**.
5. Não informe comando de build; o diretório raiz já contém `index.html`.
6. Clique em **Deploy**.

## Estrutura

- `index.html`: conteúdo e estrutura da página;
- `styles.css`: design responsivo e carrossel;
- `script.js`: interações, FAQ, animações e integração com a configuração;
- `config.js`: Pixel e links do checkout;
- `assets/`: capas e páginas reais dos produtos;
- `vercel.json`: configuração de cache e segurança.
