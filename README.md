# maylove-landing-page

Página institucional e de conversão oficial do **MayLov**.

## Stack

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4**
- **shadcn/ui** (componentes base em `src/components/ui`)
- **Identidade visual MayLov** (`Fraunces` + `Hanken Grotesk`, tokens blush/rose em `src/styles/globals.css`)

## Estrutura

```text
src/
├── components/
│   ├── layout/      # Header, Footer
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
- Build e validação: `npm run build` e `npm run lint`
