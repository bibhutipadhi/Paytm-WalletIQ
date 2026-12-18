<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Paytm WalletIQ

WalletIQ is an AI-powered digital wallet concept developed for the Paytm Build for India AI Hackathon.

## Run locally

Prerequisite: Node.js.

1. Install dependencies with `npm install`.
2. Optionally set `GEMINI_API_KEY` in `.env.local` to enable Gemini responses. Without it, the API returns demo responses.
3. Start the app with `npm run dev`.

## Deploy to Netlify

Connect the GitHub repository to Netlify. The build command is `npm run build` and the publish directory is `dist` (configured in `netlify.toml`). Set `GEMINI_API_KEY` in the Netlify environment variables to enable Gemini; never commit the key.
