# Haxmas

12 days. 12 workshops. Epic prizes. From December 13-25.

## Setup

```bash
bun install
cp .env.example .env # then fill out .env
bun run db:migrate
bun run dev
```

Before pushing, run `bun run lint`, `bun run format`, `bun run check` and `bun run knip`.

## Deploy

Haxmas runs on Orchard in the `ysws` org, project `haxmas`, built from the `Dockerfile` on every push to `main`. The container runs pending knex migrations on boot (`server.js`), then starts the SvelteKit node server on port 3000. `/up` is the health check.

Every variable in `.env.example` must be set on the deployment. `HACKCLUB_REDIRECT_URI` is `https://haxmas.hackclub.com/auth/callback`, which is also registered with Hack Club OAuth.
