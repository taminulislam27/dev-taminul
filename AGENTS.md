# AGENTS.md

Personal site for Taminul Islam: Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4. Content is file-based; there is no database or API layer. Deployed on Vercel.

## Commands

- `npm install` then `npm run dev` (http://localhost:3000)
- `npm run lint` — ESLint (`eslint .`)
- `npx tsc --noEmit` — there is no `typecheck` script; this is the typecheck command
- `npm run build` — full verification (typecheck + prerender); `npm start` serves the build
- No test framework or test script exists. Do not invent `npm test`.
- `.env.local` is optional locally; copy `.env.example` only when changing env-dependent behavior.

## Where content lives

- `src/lib/site.ts` — identity, designation, phone, nav, socials, stats, timeline, About text, contact cards. Single source of truth; edit here rather than components.
- `src/app/page.tsx` — the portfolio home page: hero, About, Skills, Education, Experience, Projects, Activities, Writing and Contact sections. Section anchors live here.
- `src/lib/projects.ts` — project cards, stack, links, `featured`, plus an optional `note` for projects without a public demo/repo. A project gets a case-study page only when it has `caseStudy: true` **and** `content/projects/<slug>.mdx` exists.
- `content/blog/<slug>.mdx` — adding the file is enough; list, tags, RSS (`/feed.xml`), sitemap, reading time and TOC are derived automatically. Frontmatter: `title`, `summary`, optional `date` (quote it), `tags`, `lang` (`en`/`bn`), `cover`, `coverAlt`, `canonical`, `medium`, `draft`.
- `content/projects/<slug>.mdx` — case-study body plus `title`/`summary`; card metadata still comes from `projects.ts`.
- Other page data: `src/lib/gallery.ts`, `now.ts`, `uses.ts`, `resume.ts`, `cp.ts`, `github.ts`.
- Images: post images in `public/blog/`, project images in `public/projects/`, gallery images in `public/images/`; keep gallery photos around 1600 px wide, WebP.

## Content gotchas

- Slugs must match `^[a-z0-9-]+$` (enforced in `src/lib/posts.ts` and `content.ts`) and match the filename.
- `draft: true` hides a post only when `NODE_ENV=production`, so drafts are visible in `npm run dev`.
- Blog, tag and project routes set `dynamicParams = false` and are statically generated. New MDX routes or tags require a rebuild/redeploy to appear in production.
- MDX uses `next-mdx-remote` v6 with its security defaults: `{expressions}`, imports/components and `{/* comments */}` are not evaluated. Use plain Markdown, GFM tables and fenced code blocks.
- MDX styles live in `src/components/mdx.tsx`; Tailwind v4 has no `prose` class/plugin here, so add element styles there.
- Tags become URLs under `/blog/tags/<tag>`; use URL-safe tag names.

## Runtime and env

- Canonical URL order in `src/lib/site.ts`: `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `http://localhost:3000`.
- Codeforces and GitHub are fetched with 1-hour revalidation and 8-second timeouts; helpers return `null` so pages can render fallbacks. Preserve that behavior.
- Contact form posts client-side to Formspree. The fallback form ID is hardcoded in `src/app/contact/page.tsx` and repeated on the home page; override it with `NEXT_PUBLIC_FORMSPREE_ID`. `GITHUB_TOKEN` is optional and scope-free.
- `next.config.ts` deliberately has no CSP because the theme switcher relies on an inline script. Don't add one without changing that.

## Git caution

This project has no `.git` of its own. The enclosing repo is rooted at `C:\Users\Moni` and currently has no commits, so `git status` from here shows the entire home directory. Stage only paths under `taminul-ph`; never run `git add -A`/`git add .` from this directory.

See `README.md` for the content overview and `LAUNCH.md` for deployment, analytics and SEO checklists.
