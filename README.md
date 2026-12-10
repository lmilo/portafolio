# Portafolio

Portafolio bilingüe (ES/EN) de Camilo Rincón: siete casos de estudio de sistemas reales, con la decisión técnica difícil de cada uno y la evidencia que la respalda.

**Demo:** https://camilorc.netlify.app

![Casos de estudio](public/capturas/motila-reserva.jpg)

## Stack

Nuxt 4 · Nuxt Content 3 · `@nuxtjs/i18n` · Tailwind CSS v4 · `@nuxtjs/seo` · TypeScript · pnpm · Netlify (formulario de contacto con nodemailer).

## Correr en local

```bash
mise install        # Node 24 + pnpm 11
pnpm install
pnpm dev            # http://localhost:3000
```

## Cómo se agrega un caso

1. Crea `content/es/casos/<slug>.md` y `content/en/casos/<slug>.md` con **el mismo slug**.
2. Frontmatter mínimo: `titulo`, `resumen`, `gancho`, `orden`, `estado` (`produccion`, `desarrollo` o `entregado`), `desde`, `evidencia`, `stack`, `enlaces`, `capturas`.
3. Cuerpo en este orden: el problema → la decisión difícil → cómo quedó → estado.
4. Las capturas van en `public/capturas/` y se declaran en `capturas:` con `archivo`, `alt` y `pie`. Las de sistemas reales se anonimizan antes de capturar.
5. Si un valor del frontmatter lleva `": "`, ponlo entre comillas: si no, el YAML se rompe en silencio. `pnpm verificar:contenido` lo detecta.

Los textos de interfaz viven en `i18n/locales/{es,en}.json`; los datos de contacto, en `app/utils/perfil.ts`.

## Verificación

| Script | Qué comprueba |
|---|---|
| `pnpm typecheck` | Tipos (vue-tsc) |
| `pnpm verificar` | Frontmatter de los casos + contraste WCAG de los pares de color |
| `pnpm verificar:enlaces` | Que cada enlace externo responda |
| `pnpm verificar:paginas [url]` | Que las páginas rindan contenido, no solo 200 (con el sitio corriendo) |

GitHub Actions corre `typecheck`, `verificar` y `build` en cada push y pull request.

## Deploy

Netlify ejecuta `pnpm build` (ver `netlify.toml`). No uses `pnpm generate`: no empaqueta la función de `/api/contacto`. El formulario necesita las variables SMTP (`NUXT_SMTP_*`, `NUXT_CORREO_DESTINO`); sin ellas responde 503 y degrada al correo directo.

## Licencia

Código bajo MIT (ver `LICENSE`). Textos, capturas y demás contenido editorial: todos los derechos reservados.

<details>
<summary>English summary</summary>

Bilingual (ES/EN) portfolio of Camilo Rincón: seven case studies of production systems, each with its hard technical decision and the evidence behind it. Live at https://camilorc.netlify.app.

**Stack:** Nuxt 4, Nuxt Content 3, `@nuxtjs/i18n`, Tailwind CSS v4, TypeScript, pnpm, Netlify.

**Run:** `mise install && pnpm install && pnpm dev`.

**Add a case:** create `content/es/casos/<slug>.md` and `content/en/casos/<slug>.md` with the same slug; quote any frontmatter value containing `": "`; put screenshots in `public/capturas/`.

**Checks:** `pnpm typecheck`, `pnpm verificar` (frontmatter + WCAG contrast), `pnpm verificar:enlaces`, `pnpm verificar:paginas`. CI runs typecheck, verificar and build.

**Deploy:** Netlify with `pnpm build` (not `generate`, which would drop the contact function).

Code is MIT-licensed; text, screenshots and other editorial content are all rights reserved.
</details>
