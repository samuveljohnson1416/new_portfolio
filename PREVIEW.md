# Portfolio preview

Use npm ci and npm run dev. The original terminal homepage is at / with services and the technology list below the social links. All the original detail routes remain. The original seven local edits are the base of this preview.

## Visit alerts

Default builds export static files with alerts off. To use alerts on Vercel choose the Next.js preset, clear any output directory override, and set the five visit variables in .env.example before building. VISIT_ORIGIN must be the exact site origin with no trailing slash. Use a private Discord channel webhook and an Upstash REST database. Keep the last four variables server-side. For a local production simulation build with NEXT_PUBLIC_VISIT_ALERTS=1 and run npm run start:server. Run node --test visit.test.mjs with Node 24+ for mock checks.

The client attempts once per visible tab session, skips Global Privacy Control, Do Not Track and unavailable storage, and does not retry failed sends. A Redis NX lock allows one alert per minute across visitors. The message includes no IP, URL, location or browser data. Hosting providers can still log requests. A visit is a signal and does not prove a human visited. Origin checks are not authentication. Apply a Vercel firewall rate limit to /api/visit before public rollout to limit requests to Redis.

## Interaction review

Use Ctrl+K or Command+K to run services and skills. Try the audience picker and the links in the services section. The original magnetic buttons use bounded spring motion inspired by Rune and scale around the press point. The Matrix background stops when hidden or outside the viewport.

For browser regression checks, run the alert-enabled local build on 127.0.0.1 port 4199, install Python Playwright and Chromium, and run python preview-check.py .next/cache/review. Visit alerts and GitHub calls are mocked.
