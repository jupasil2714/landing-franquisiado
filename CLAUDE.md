@AGENTS.md

## Project Conventions

### Proxy (not Middleware)
This project uses **Next.js 16+** which renamed `middleware.ts` to `proxy.ts`. Always use the proxy pattern:
- File: `proxy.ts` (NOT `middleware.ts`)
- Export: `export function proxy(request: NextRequest)` (NOT `middleware`)
- Docs: `node_modules/next/dist/docs/01-app/01-getting-started/16-proxy.md`

### i18n
- Locale routing via `app/[locale]/` with `proxy.ts` for redirect
- Dictionaries in `lib/dictionaries/{es,en}.ts`
- All UI text comes from dictionary props, never hardcoded
- Default locale: `es`
