# WIBAZA

Loja virtual em React, Vite e Tailwind CSS.

## Funcionalidades

- Grade responsiva de produtos
- Busca sem diferenciar acentos ou letras maiúsculas
- Filtro por categorias reais dos produtos
- Favoritos salvos no navegador
- Carrinho salvo no navegador
- Checkout com nome, telefone, endereço e forma de pagamento
- Pedidos salvos localmente e visíveis em “Meus pedidos”

## Desenvolvimento

```bash
npm install
npm run dev
```

## Verificação

```bash
npm test
npm run lint
npm run build
```

## Pedidos pelo WhatsApp

Para abrir o WhatsApp da loja ao confirmar um pedido, configure a variável de
ambiente abaixo no serviço de hospedagem, usando DDI + DDD + número, somente
com dígitos:

```bash
VITE_WHATSAPP_NUMBER=5500000000000
```

Sem essa variável, o pedido continua sendo registrado no navegador do
cliente, mas não é enviado para a loja. Para vendas reais, conecte um backend
ou uma plataforma de pagamentos antes de divulgar a loja.
