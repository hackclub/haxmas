# Haxmas

12 days. 12 workshops. Epic prizes. December 13-25, 2025.

Haxmas has wrapped up, so this is now a static archive: the home page, FAQ, credits, and a snapshot of each day's workshop README in `src/content/`. Login, the shop, profiles and the admin page are gone; the old dynamic app is in git history at `106f861`.

## Develop

```bash
bun install
bun run dev
```

Before pushing, run `bun run lint`, `bun run format`, `bun run check` and `bun run knip`.

## Deploy

Haxmas runs on Orchard in the `ysws` org, project `haxmas`, built from the `Dockerfile` on every push to `main`. SvelteKit prerenders every page with adapter-static and `dhi.io/nginx:1` serves them on port 8080. `/up` is the health check, and unknown paths redirect to `/`.
