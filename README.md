# Jonathan Malagueta | Portfolio

![Angular](https://img.shields.io/badge/Angular-21-dd0031?style=flat&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat&logo=tailwindcss)
![Status](https://img.shields.io/badge/Build-Passing-brightgreen)

> **Agentes de IA em produção, com prova de que funcionam.**

---

## Sobre o projeto

Portfólio de **Jonathan Malagueta**, engenheiro de software sênior focado em agentes de IA. Mostra os projetos abertos (Zelador e Gauntlet), o trabalho em sistemas críticos e a trajetória, sem expor clientes.

## Marca

| Cor | Hex | Uso |
| --- | --- | --- |
| Vinho | `#7A0C2E` | Cor da marca |
| Vinho-profundo | `#2A0A14` | Fundo escuro e código |
| Noite | `#1E040C` | Topo do site, com a rede de nós |
| Céu | `#9DD8F1` | Acento sobre fundo escuro |
| Aço | `#256A8C` | Azul para fundo claro |
| Sol | `#F2C230` | Destaque raro |

As cores da marca ficam em `tailwind.config.ts`. Os papéis que mudam entre tema claro e escuro (`bg`, `ink`, `action`...) ficam em `src/styles.scss`.

## Stack

Angular 21 (standalone, signals, zoneless), TypeScript, Tailwind CSS 3.4 com SCSS e fontes locais via Fontsource. Deploy na Vercel.

## Estrutura

```text
public/                      # Foto, favicon e imagem de compartilhamento
src/
├── app.component.*          # Página e meta tags
├── components/
│   ├── check-grid/          # Grade interativa com o resultado da demo do Gauntlet
│   └── services/            # TranslationService (i18n por signals)
├── data/i18n.data.ts        # Todo o texto, em PT e EN
└── styles.scss              # Tema claro e escuro
```

---

## Scripts

```bash
npm run dev       # Servidor de desenvolvimento
npm run build     # Build de produção
npm run preview   # Servidor em modo produção
```

### Variáveis de Ambiente

O build gera `src/environments/environment.ts` a partir de um `.env` local (ou das variáveis do ambiente de deploy):

```bash
VITE_PUBLIC_URL=
VITE_WHATSAPP_URL=
VITE_GITHUB_URL=
VITE_LINKEDIN_URL=
```

---

## Deploy

Configurado para Vercel:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

---

## Licença

MIT
