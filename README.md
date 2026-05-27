# Sarthi — Swiggy Delivery Partner Co-pilot (ProdCom Demo)

Voice-first prototype for delivery partners: onboarding, crisis co-pilot, and morning coaching. **Sarvam AI** powers text-to-speech (Sarthi) and speech-to-text (partner mic). No LLM — all flows are scripted for a reliable hackathon demo.

**Live demo (use this link):** [https://sarthi-swiggy-demo.vercel.app](https://sarthi-swiggy-demo.vercel.app)

**Backup URL:** [https://sarthi-swiggy-demo-anmolsureka006-4937s-projects.vercel.app](https://sarthi-swiggy-demo-anmolsureka006-4937s-projects.vercel.app)

> Do **not** use `swiggy-sarthi.vercel.app` — that hostname had a broken SSL/alias binding.  
> **Public access:** Keep Vercel SSO off: `npx vercel project protection disable sarthi-swiggy-demo --sso`

**Repository:** [github.com/anmolsureka30/Swiggy-Sarthi](https://github.com/anmolsureka30/Swiggy-Sarthi)

## Demo flows

1. **Onboarding (A)** — Sarthi speaks welcome, KYC guidance, training scenarios  
2. **Crisis (B)** — Hold Sarthi button → speak → STT → scripted Hindi response + TTS  
3. **Coaching (C)** — Morning audio brief with real TTS playback  

Desktop: storyboard frames 1–6 sync on the left. Mobile: compact story strip above the phone.

## Local development

1. Copy `.env.example` to `.env` and set `SARVAM_API_KEY` from [Sarvam AI](https://www.sarvam.ai/).  
2. Install Vercel CLI: `npm i -g vercel`  
3. Run: `npm run dev` (or `vercel dev`)  
4. Open the URL shown (API routes require `vercel dev`, not a plain static file server).

Optional: add `?dev=1` to show the Tweaks panel.

## Deploy to Vercel

```bash
vercel link
vercel env add SARVAM_API_KEY
vercel --prod
```

Set `SARVAM_API_KEY` in the Vercel dashboard under Project → Settings → Environment Variables. The key is only used by `/api/tts` and `/api/stt` — never exposed to the browser.

### Connect GitHub to Vercel (optional)

1. Import this repo in [Vercel](https://vercel.com) → **Add New Project** → select `anmolsureka30/Swiggy-Sarthi`.
2. Add environment variable `SARVAM_API_KEY` (Production, Preview, Development).
3. Deploy. Pushes to `main` will auto-deploy; production URL can stay `swiggy-sarthi.vercel.app` if you assign the same project/domain.

`.env` is gitignored — copy `.env.example` locally only.

## API routes

| Route | Purpose |
|-------|---------|
| `POST /api/tts` | Proxy to Sarvam `text-to-speech/stream` (bulbul:v3, hi-IN, ashutosh) |
| `POST /api/stt` | Proxy to Sarvam `speech-to-text` (saaras:v3, codemix) |

## Storyboard assets

`storyboard/1-The Crisis Begins.png` … `6-Three Weeks Later.png` — mapped to screens in `storyboard-panel.jsx`.
