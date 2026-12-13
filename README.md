# Kiro AI – Gemini backend

## Vercel deployment
1. Import this repository into Vercel (or push these files to the connected GitHub repository).
2. In Vercel → Project → Settings → Environment Variables, add:
   - `GEMINI_API_KEY` = your Gemini API key (keep it secret; never put it in extension files).
   - Optional: `GEMINI_MODEL` = `gemini-2.5-flash`.
3. Redeploy the project.
4. Health check: `https://YOUR-PROJECT.vercel.app/health` (returns JSON with `provider: "gemini"` and `configured: true`).
5. In Kiro AI options, set the server URL to `https://YOUR-PROJECT.vercel.app` (without `/health`).

Vercel uses the serverless functions in `api/`. The root `server.js` is for local Node.js use.

## Local use
Requires Node.js 18+. Set `GEMINI_API_KEY`, then run `npm install` and `npm start`. The local health endpoint is `http://localhost:8787/health`.
