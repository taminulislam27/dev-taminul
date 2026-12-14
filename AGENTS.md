# AGENTS.md

Personal site for Taminul Islam: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 (CSS-first, via `globals.css` + PostCSS — there is no `tailwind.config`). Content is file-based; no database or API layer. Deployed on Vercel.

## Commands

- `npm ci` (or `npm install`), then `npm run dev` (http://localhost:3000)
- No CI and no tests exist. Do not invent `npm test`. Verify locally, in this order: `npm run lint` → `npx tsc --noEmit` (there is no `typecheck` script) → `npm run build` (also runs TypeScript and prerenders; `npm start` serves the build).
- Quirk: `eslint-config-next` is still 15.x while `next` is 16.x. Lint passes as-is; don't bump it in isolation without re-running lint + build.
- `.env.local` is optional locally; copy `.env.example` only when changing env-dependent behavior.

## Where content lives

- `src/lib/site.ts` — identity, designation, phone, nav, socials, stats, About text, contact cards. Single source of truth for those; edit here rather than components. Also derives the canonical URL (see Runtime).
- `src/lib/resume.ts` — skills, education, experience, and the resume PDF path. The home page's Skills/Education/Experience sections read from here, **not** `site.ts`; keep its timeline in sync with `site.ts`.
- `src/app/page.tsx` — home page sections and anchors: `#about`, `#skills`, `#education`, `#experience`, `#projects`, `#activities`, Writing (no anchor), `#contact`. Navbar links are `site.ts` `nav`.
- `src/lib/projects.ts` — project cards, stack, links, `featured`, optional `note` (shown on the detail page when there's no public demo/repo). Missing `live`/`repo` links are hidden. A case-study page exists only when `caseStudy: true` **and** `content/projects/<slug>.mdx` exists — both are required, or the route 404s.
- `content/blog/<slug>.mdx` — adding the file is enough; list, tags, RSS (`/feed.xml`), sitemap, reading time and TOC are derived. Frontmatter: `title`, `summary`, optional `date`, `tags`, `lang` (`en`/`bn`), `cover`, `coverAlt`, `canonical` (SEO canonical if first published elsewhere), `medium` (the "Originally published on Medium" note; `canonical` takes precedence for that note too), `draft`.
- `content/projects/<slug>.mdx` — case-study body plus `title`/`summary`; card metadata still comes from `projects.ts`.
- Other page data: `src/lib/gallery.ts` (photos/certificates + Activities text), `now.ts`, `uses.ts`, `cp.ts`, `github.ts`.
- Images: `public/blog/`, `public/projects/`, `public/images/`. Gallery entries in `gallery.ts` need the file's real pixel width/height; keep photos ~1600px wide, WebP.

## Content gotchas

- Slugs must match `^[a-z0-9-]+$` (enforced in `src/lib/posts.ts` and `src/lib/content.ts`) and match the filename.
- Tags are used verbatim as URL segments under `/blog/tags/<tag>` (no slugification) — use lowercase kebab-case tags only.
- `draft: true` hides a post only when `NODE_ENV=production`, so drafts are visible in `npm run dev` (including lists and sitemap).
- Blog, tag and project routes set `dynamicParams = false` and are statically generated from `generateStaticParams`. New MDX files or tags will 404 in production until a rebuild/redeploy.
- MDX (`next-mdx-remote` v6, defaults in `src/lib/mdx-options.ts`) doesn't evaluate `{expressions}`, imports, custom components or `{/* comments */}`. Use plain Markdown, GFM tables and fenced code blocks. Element styles live in `src/components/mdx.tsx` (Tailwind v4 has no `prose` class here); add styles there, not in posts.
- Theme tokens (light/dark) live in `src/app/globals.css` (`:root` / `.dark`); dark mode is class-based via `@custom-variant dark`.

## Runtime and env

- Canonical URL order in `src/lib/site.ts`: `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `http://localhost:3000`.
- Codeforces (`src/lib/cp.ts`) and GitHub (`src/lib/github.ts`) are fetched with 1-hour revalidation and 8-second timeouts; helpers return `null` so pages render fallbacks. Preserve that. `GITHUB_TOKEN` is optional and scope-free.
- Contact form (`src/components/contact-form.tsx`, Zod-validated, honeypot `_gotcha`, mailto fallback when no form ID) is used on the home page and `/contact`. Both call sites pass the same hardcoded fallback Formspree ID (`NEXT_PUBLIC_FORMSPREE_ID || "mdeaqvdp"`) — change both, or rely on the env override (on Vercel its type must be **Config**, not Secret, and a redeploy is needed after changing it).
- `next.config.ts` deliberately has no CSP because the theme switcher (`next-themes`) relies on an inline script. Don't add one without changing that.

## Git

This folder is its own repo (`main` tracking `origin/main` at github.com/taminulislam27/dev-taminul). `.gitignore` covers `node_modules`, `.next` and `.env*.local`.

See `README.md` for the content overview and `LAUNCH.md` for deployment, analytics and SEO checklists.
