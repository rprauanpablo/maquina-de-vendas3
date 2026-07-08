# Máquina de Vendas no WhatsApp — instalação

## Rastreamento configurado

- Meta Pixel: `1049642726796206`.
- Evento `PageView`: disparado quando a página abre.
- Evento `InitiateCheckout`: disparado pelo checkout da Kiwify, onde o Pixel `1049642726796206` já está configurado.
- O fallback oficial `noscript` do Meta Pixel também está instalado.
- Checkout: `https://pay.kiwify.com.br/Cdxckl8`.

Os botões de compra transportam automaticamente estes parâmetros recebidos na URL da página para o checkout:

`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `src`, `sck`, `fbclid` e `gclid`.

Exemplo de entrada:

`https://seudominio.com/?utm_source=facebook&utm_medium=cpc&utm_campaign=maquina-vendas&utm_content=video-01`

Destino gerado no botão:

`https://pay.kiwify.com.br/Cdxckl8?utm_source=facebook&utm_medium=cpc&utm_campaign=maquina-vendas&utm_content=video-01`

## Publicação

Este pacote contém o projeto completo em React/TanStack Start. Não envie somente a pasta `src`: extraia e envie a pasta inteira, mantendo a estrutura dos arquivos.

### Hospedagem com Node.js/Bun

1. Extraia o ZIP na pasta da aplicação.
2. Use Node.js 20 ou superior (ou Bun 1.2 ou superior).
3. Execute `bun install` e depois `bun run build`.
4. Configure a hospedagem conforme o suporte dela para aplicações TanStack Start.
5. Aponte o domínio para a aplicação.

Se o painel usar npm em vez de Bun, execute `npm install` e `npm run build`.

### cPanel/FTP somente estático

Este projeto não deve ser colocado diretamente em `public_html` como código-fonte. Se a hospedagem aceitar apenas HTML/CSS/JS estático, ela não executará o projeto React/TanStack Start. Nesse caso, solicite ao suporte a ativação de Node.js para o domínio ou publique o projeto em uma plataforma compatível e aponte o domínio para ela.

### Erros comuns

- `node_modules` ausente: normal; execute `bun install` ou `npm install` na hospedagem.
- Página branca após enviar apenas `src`: envie e extraia o ZIP completo.
- Erro de versão: selecione Node.js 20 ou superior.
- Hospedagem sem terminal/comando de build: o plano é somente estático e precisa de suporte a Node.js ou de uma plataforma compatível.

## Conferência após publicar

1. Abra a página usando uma URL com UTMs de teste.
2. Passe o mouse ou clique em “Garantir meu acesso agora” e confira se a URL da Kiwify contém os mesmos parâmetros.
3. Use a extensão Meta Pixel Helper para confirmar `PageView` na página e `InitiateCheckout` no checkout.
4. Confira o teste de eventos no Gerenciador de Eventos da Meta.
5. Na Kiwify, confirme que o mesmo Pixel está vinculado ao produto/checkout para registrar a compra. O evento de compra acontece no checkout da Kiwify, não na landing page.

## Onde alterar depois

- Página: `src/components/SalesPage.tsx`
- Pixel: `src/routes/__root.tsx`
- Estilos: `src/styles.css`
- Metadados: `src/routes/index.tsx`