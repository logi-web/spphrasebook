# Sp · Spanish Phrasebook

A Material You-styled Spanish phrasebook PWA, localized for travelers in mainland Spain (Castilian pronunciation, Spain-specific vocabulary, plus a Catalan section for Barcelona). Content from the [Wikivoyage Spanish phrasebook](https://en.wikivoyage.org/wiki/Spanish_phrasebook).

**Live site:** https://logi-web.github.io/spphrasebook/

## Features

- 14 phrase categories (Basics, Emergencies, Eating, Transport, Catalan, and more)
- Grammar guide with verb tense tables, ser/estar, pronunciation, Spain-specific notes
- Search scoped per tab (phrases / grammar / saved)
- Text-to-speech via your device's built-in voices (free, offline)
- Save favorite phrases (persists across sessions)
- Installable as a PWA — works fully offline after first load
- No tracking, no ads, no accounts

## Quick start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

## Deploying to GitHub Pages

This repo includes a GitHub Actions workflow that auto-deploys to GitHub Pages on every push to `main`.

### One-time setup

1. **Create the GitHub repo** at `https://github.com/logi-web/spphrasebook` (public)
2. **Push this code** (see below)
3. **Enable Pages**: go to repo Settings → Pages → under "Build and deployment", set Source to **GitHub Actions**
4. Wait 2-3 minutes for the first build to finish
5. Visit `https://logi-web.github.io/spphrasebook/`

### Pushing the code

If starting fresh:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/logi-web/spphrasebook.git
git push -u origin main
```

### Updating later

Edit code, then:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

GitHub Actions will rebuild and redeploy automatically. Check progress in the **Actions** tab of your repo.

## Installing as a PWA on Android

1. Open `https://logi-web.github.io/spphrasebook/` in **Chrome on Android**
2. Tap the **⋮ menu** → **Install app** (or **Add to Home screen**)
3. The Sp icon will land on your home screen and behave like a native app
4. Works offline after first load — the service worker caches everything

On iOS Safari: use the Share menu → "Add to Home Screen". TTS quality on iOS is generally excellent.

## Project structure

```
spphrasebook/
├── public/
│   ├── manifest.json       # PWA manifest
│   ├── sw.js               # Service worker (offline cache)
│   ├── logo.svg            # Source logo
│   ├── icon-maskable-192.png
│   └── icon-maskable-512.png
├── src/
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point, registers SW
│   └── index.css           # Global styles
├── .github/workflows/
│   └── deploy.yml          # Auto-deploy to GitHub Pages
├── index.html              # HTML template with PWA meta tags
├── vite.config.js          # Vite config (base path matters!)
├── package.json
├── LICENSE                 # MIT (code)
└── LICENSE-CONTENT         # CC BY-SA 4.0 (content)
```

## Customizing for another city or country

To adapt for, say, Mexico City or Buenos Aires:

1. In `src/App.jsx`, find the `MapPin` block near the top of the app bar and change "Barcelona, Spain · Castilian pronunciation"
2. In the `CATEGORIES` data, update pronunciations (replace "th" sounds with "s" for Latin America)
3. Swap Spain-specific vocabulary (coche → carro, zumo → jugo, etc.)
4. Remove or replace the Catalan category
5. Update the Grammar cards for region-specific notes

## Licensing

- **Code**: [MIT License](./LICENSE)
- **Phrasebook content**: [CC BY-SA 4.0](./LICENSE-CONTENT) (because it's adapted from Wikivoyage)

If you fork or remix this, your content must also be CC BY-SA 4.0. Your additional code can be whatever license you like.

## Credits

- Phrasebook content adapted from [Wikivoyage](https://en.wikivoyage.org/wiki/Spanish_phrasebook)
- Built with [React](https://react.dev) and [Vite](https://vite.dev)
- Icons from [Lucide](https://lucide.dev)
- Material You design system by Google

## Known limitations

- **Material You dynamic theming is not supported** — web apps can't read your device's wallpaper-derived palette. The terracotta theme is fixed.
- **TTS voice quality varies by device** — Android uses Google's neural voices (usually great), iOS uses Apple's (excellent), desktop varies. If you don't see Spanish voices in Settings, your OS may not have them installed.
- **Not on F-Droid** — this is a PWA, not an APK. If you want it on F-Droid, the next step would be wrapping it with [Capacitor](https://capacitorjs.com).
