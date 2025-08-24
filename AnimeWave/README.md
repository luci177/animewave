# AnimeWave — Auto-updating Anime Streaming Site

A Next.js 14 app with built-in API routes that self-hosts [@consumet/extensions] to fetch anime info and **streaming sources** from public providers (e.g., Gogoanime).

> ✅ No database. ✅ Auto updates. ✅ Streaming links. ✅ One-click deploy to Vercel.

## Quick Start (Local)

```bash
npm i
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel (Recommended)

1. Create a new Vercel project → Import this folder.
2. Set **Build Command**: `npm run build`
3. Set **Output**: `.next`
4. Set **Node.js** runtime (not Edge).
5. Deploy.

> If you see provider rate-limits, consider deploying to **Railway/Render** (Node server) or add a simple cache.

## APIs (self-hosted)

- `GET /api/search?q={query}` → Search shows, returns list.
- `GET /api/info?id={gogo-id}` → Anime details + episodes.
- `GET /api/sources?episodeId={episode-id}` → Streaming sources (m3u8/mp4).

These endpoints use `@consumet/extensions` under the hood.

## Notes

- This is for **educational/testing**. Respect original content owners and your local laws.
- Some providers change HTML/Cf protections; redeploy with latest `@consumet/extensions` if something breaks.