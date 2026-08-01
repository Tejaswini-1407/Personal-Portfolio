# Kumbha Sai Lakshmi Tejaswini - Portfolio

A responsive personal portfolio for a Computer Science student and aspiring full-stack web developer. The site presents education, technical skills, projects, internship experience, certifications, and professional contact links in a dark, colourful interface.

## Run locally

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

## Production checks

```bash
npm run lint
npm test
```

`npm test` creates the production build and verifies the rendered portfolio content, metadata, links, resume, profile photo, and absence of a contact form.

## Deployment

The project uses vinext and produces a Cloudflare Worker-compatible build in `dist/`.

```bash
npm run build
npm run start
```

The deployed portfolio is available at [tejaswini-fullstack-portfolio.kumbhasailakshmiteja.chatgpt.site](https://tejaswini-fullstack-portfolio.kumbhasailakshmiteja.chatgpt.site/).

## Main files

- `app/portfolio.tsx` - portfolio content and interactions
- `app/globals.css` - responsive visual system and motion
- `app/layout.tsx` - SEO and social metadata
- `public/` - profile photograph, resume, favicon, and social preview
