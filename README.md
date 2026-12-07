# maylove-landing-page

Página institucional e de conversão oficial do **MayLov**.

## Integração com o app v2

A landing apresenta o produto. Os botões de cadastro e login levam o navegador
para `/register` e `/login` no [`maylove-app-v2`](https://github.com/Start-up-2-0/maylove-app-v2).
O destino vem de `VITE_APP_URL`, com padrão local `http://localhost:5174`.
Os formulários e as chamadas REST à [`maylove-api`](https://github.com/Start-up-2-0/maylove-api)
ficam no app v2. A landing funciona sem conexão direta com a API.

O **`maylove-app` é legado e fica fora do escopo de alterações**. Use o
`maylove-app-v2` como destino dos links da landing.

## Stack

- **React 19 + TypeScript + Vite 7**
- **Tailwind CSS v4**
- **shadcn/ui** (componentes base em `src/components/ui`)
- **Motion e GSAP** para animações
- **Identidade visual MayLov** (`Fraunces` + `Hanken Grotesk`, tokens blush/rose em `src/styles/globals.css`)

## Estrutura

```text
src/
├── animations/  # Componentes e configurações de animação
├── components/
│   ├── layout/      # Navbar, Footer
│   └── ui/          # Componentes shadcn/ui
├── config/          # Variáveis de ambiente (VITE_APP_URL)
├── lib/             # Utilitários (cn)
├── sections/        # Seções da landing page (Hero, Features, Pricing, FAQ, CTA)
└── styles/          # Tokens visuais e CSS global
```

## Desenvolvimento

```bash
cp .env.example .env
npm install
npm run dev
```

- URL padrão: `http://localhost:5173`
- Configure `VITE_APP_URL` com a origem do app v2 antes de gerar o build de cada ambiente.
- Build e validação: `npm run build` e `npm run lint`
