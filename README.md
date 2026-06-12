# Kit Festa Copa do Mundo 2026 — Landing Page

Página de vendas em Vite + React + Tailwind, oferta única (R$14,90), tema Copa do Mundo 2026.

## Rodar local
```bash
npm install
npm run dev
```

## Build de produção
```bash
npm run build      # gera /dist
npm run preview    # testa o build local
```

## Deploy na Vercel
1. Suba a pasta num repositório (GitHub).
2. Importe na Vercel. O framework Vite é detectado sozinho.
   - Build command: `npm run build`
   - Output directory: `dist`
3. Pronto.

## Onde editar
- Textos, preço, links, depoimentos, bônus, FAQ, galeria: `src/data/content.js`
- Cores do tema (paleta da bandeira): `tailwind.config.js`
- Seções: `src/components/`

## Já configurado
- Meta Pixel `995114969590504` (PageView no `index.html` + InitiateCheckout no clique de compra)
- Checkout Wiapy no botão da seção de oferta
- Todos os outros botões ancoram para `#oferta`
- Timer 24h persistido em localStorage com fallback seguro
- Imagens com lazy load, reveal on scroll, prefers-reduced-motion respeitado
