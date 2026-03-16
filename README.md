# Auto Response Generator

A PWA (Progressive Web App) that generates email replies matching **your personal writing style**, learned from your actual sent emails.

Paste a received email, and the app drafts a reply that sounds like you — in English or Korean, with the right tone, structure, and closing.

![Auto Response Generator screenshot](https://img.shields.io/badge/PWA-Installable-6366f1?style=flat-square&logo=pwa) ![No Backend](https://img.shields.io/badge/Backend-None-green?style=flat-square) ![Claude API](https://img.shields.io/badge/Powered%20by-Claude%20API-orange?style=flat-square)

---

## Features

- **Style-matched replies** — Trained on your sent email patterns (greeting, structure, closing, tone)
- **Bilingual** — Auto-detects language (English / Korean) and replies accordingly
- **Customizable profile** — Name, company, signature, closing phrases — all configurable in Settings
- **Tone & length control** — Professional / Casual / Formal × Short / Medium / Long
- **PWA installable** — Install as a standalone app on desktop or mobile
- **Offline-ready** — Static assets cached via Service Worker
- **No backend** — Runs entirely in the browser; API calls go directly to Anthropic
- **Privacy-first** — All personal data stored in `localStorage` only; nothing hardcoded in source code

---

## How It Works

```
1. You paste the received email
2. The app builds a system prompt with your profile + writing style examples
3. Claude API generates a reply that matches your tone and structure
4. You review, edit if needed, and copy to clipboard
```

The writing style examples in the system prompt are derived from analyzing ~1,500 actual sent emails, capturing patterns like:
- Greeting format (`Hi [Name],` / `안녕하십니까 [직함],`)
- Paragraph structure (concise, no fluff)
- Closing phrase (`Kind regards, Minjun` / `감사합니다. 최민준 드림.`)
- Response depth matching (simple question → short reply, complex question → detailed explanation)

---

## Getting Started

### 1. Clone & Open

```bash
git clone https://github.com/YOUR_USERNAME/auto-response.git
cd auto-response
```

Open `index.html` in your browser — no build step required.

### 2. Get an API Key

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Settings → **API Keys** → Create new key
3. Settings → **Plans & Billing** → Buy credits (min $5)

### 3. Configure

Click the ⚙ Settings icon in the app:

| Field | Description |
|-------|-------------|
| **Your Name** | Used in greeting/closing |
| **Role / Company** | Included in system prompt context |
| **Email / Mobile** | For signature block |
| **English Closing** | e.g. `Kind regards, John` |
| **Korean Closing** | e.g. `감사합니다. 홍길동 드림.` |
| **API Key** | Your Anthropic API key |

### 4. Use

1. Paste the received email
2. Optionally fill in Sender Name and Subject
3. Click **Generate Reply** (or `Ctrl+Enter`)
4. Edit the generated reply if needed
5. Click **Copy** → Paste into your email client

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML + CSS + Vanilla JS |
| AI Model | Claude Sonnet 4.6 via Anthropic API |
| Storage | `localStorage` (API key, profile, preferences) |
| PWA | Service Worker + Web App Manifest |
| Backend | None — direct browser-to-API calls |

---

## File Structure

```
auto-response/
├── index.html        # Main UI
├── style.css         # Styling (modern, responsive)
├── app.js            # Logic, prompt builder, API calls
├── sw.js             # Service Worker (offline caching)
├── manifest.json     # PWA manifest
├── icon.svg          # App icon (SVG)
├── icon-192.png      # App icon (192×192)
├── icon-512.png      # App icon (512×512)
├── .gitignore        # Excludes personal data files
└── README.md         # This file
```

> `memory.md`, `setting.md`, and `server.js` are local-only files excluded from the repository.

---

## Privacy & Security

- **No personal data in source code** — all profile info is stored in the browser's `localStorage`
- **API key never leaves your browser** — sent directly to `api.anthropic.com` over HTTPS
- **No external scripts or CDNs** — zero supply-chain risk
- **No analytics or tracking**
- **Service Worker** does not cache API responses

---

## License

MIT
