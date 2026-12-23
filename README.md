# Portafolio de Carlos Olivera Mispireta

Sitio personal en español (`/`) e inglés (`/en`): https://coliveramispireta.vercel.app

Next.js 15, React 19, TypeScript y Tailwind CSS 4. Las dos páginas se generan como contenido estático.

## Uso

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run typecheck
npm run lint
```

## Dónde editar

| Qué | Archivo |
|---|---|
| Textos | `src/content/es.ts` y `src/content/en.ts` |
| Proyectos | `src/content/projects.es.ts` y `src/content/projects.en.ts` |
| Correo, WhatsApp y redes | `src/content/site.ts` |
| Colores y tipografía | `src/app/globals.css` |
| Foto, CV e imagen para redes | `public/` |

Los dos idiomas comparten el tipo de `src/content/types.ts`: si falta un campo en uno, `npm run typecheck` avisa.

Los diagramas de proyectos se dibujan solos a partir de `rows` y `edges`; `key: true` resalta un nodo.

El formulario no usa servidor: abre WhatsApp o el correo del visitante con el mensaje listo.
