# SR's GenAI Studio

Curriculum management console for GenAI & Agentic AI training delivery: a fixed 40-hour master template, cloned into customizable corporate/academic engagements, with a day-by-day planner, a cross-cutting concepts reference library, file attachments, and code snippets.

## Local development

Requires a Postgres database (any provider — [Neon](https://neon.tech) has a free tier that works well).

```bash
npm install
cp .env.example .env   # fill in DATABASE_URL at minimum
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without `BLOB_READ_WRITE_TOKEN` set, file uploads fall back to local disk (`./storage/uploads`) — fine for local dev, but that storage does not persist on Vercel. Without `APP_PASSWORD` set, the app has no login gate.

## Deploying to Vercel

1. **Database** — create a Postgres database (Neon, Vercel Postgres, or Supabase all work). Copy its connection string.
2. **File storage** — in the Vercel project's Storage tab, create a Blob store and connect it to the project. This sets `BLOB_READ_WRITE_TOKEN` automatically.
3. **Env vars** — in the Vercel project's Environment Variables settings, set:
   - `DATABASE_URL` — from step 1
   - `APP_PASSWORD` — a shared password for the app (see [src/middleware.ts](src/middleware.ts); leave unset to disable the login gate)
4. **Deploy** — connect the GitHub repo to a new Vercel project (or `vercel --prod`). The build runs `prisma generate` automatically via the `postinstall` script.
5. **Migrate + seed the production database once**, from your machine, pointed at the production `DATABASE_URL`:
   ```bash
   DATABASE_URL="<production connection string>" npx prisma migrate deploy
   DATABASE_URL="<production connection string>" npx prisma db seed
   ```

After that, `git push` to `main` auto-deploys. Schema changes: edit `prisma/schema.prisma`, run `npx prisma migrate dev --name <description>` locally to generate a migration, commit it, then run `prisma migrate deploy` against production (steps 5 above) after the deploy picks up the new code.

## Architecture notes

- **Database**: Postgres via Prisma (`@prisma/adapter-pg`). One `Curriculum` table serves both the master `TEMPLATE` and cloned `ENGAGEMENT` rows — see [prisma/schema.prisma](prisma/schema.prisma).
- **Content source of truth**: curriculum content (day topics, instructor notes, the concepts library) is authored in a separate Obsidian vault and synced into `prisma/seed-data.ts` / `prisma/concepts-data.ts`, then applied via `npx prisma db seed` — the seed script reconciles rather than only appending, so it's safe to re-run after edits.
- **File storage**: Vercel Blob in production, local disk fallback for offline dev — see [src/lib/storage.ts](src/lib/storage.ts).
- **Auth**: a single shared-password gate via Edge middleware (no user accounts) — see [src/middleware.ts](src/middleware.ts).
