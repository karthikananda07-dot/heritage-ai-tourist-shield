# Heritage AI: Offline Reconstruction & Tourist Shield

An offline-first mobile-web prototype for heritage tourism featuring procedural 3D monument reconstruction, ancient script OCR simulation, souvenir fair-price auditing, and Web Audio spatial soundscapes.

## Modules

- **`index.html`** — **3D AR Time Machine**: Procedural Three.js monument reconstructions (Sanchi Stupa, Konark Sun Temple, Hampi Stone Chariot, Ajanta Cave 1), Ruin-to-Glory morph slider, lighting switcher, touch/mouse controls, and optional live camera AR backdrop.
- **`translator.html`** — **Script OCR & Translator**: Viewfinder & image upload for Ashokan Brahmi, Proto-Odia/Kalinga, Medieval Kannada-Grantha, and Vakataka Brahmi inscriptions with English/Hindi/Tamil/Telugu translations, glyph breakdown, speech synthesis, and `localStorage` logbook.
- **`fairprice.html`** — **Souvenir Bargain Shield**: Market baseline comparison, markup risk gauge, cost breakdown, simulated scan button, and regional bargaining phrases with audio playback.
- **`audio.html`** — **Spatial Acoustic Time Machine**: Offline Web Audio API synthesizer with HRTF 3D spatial panner radar, echo/reverb DSP, multi-track mixer, and live frequency spectrum visualizer.
- **`assets/database.json`** & **`assets/common.js`** — Central offline manifest, shared utilities, and embedded fallback dataset.
- **`sw.js`** & **`manifest.webmanifest`** — Service Worker and PWA manifest for offline caching once loaded over HTTP/HTTPS.

## Run Locally

Requires Node.js (zero npm dependencies required):

```bash
npm start
# or
node server.js
```

Then open `http://localhost:8080/index.html`.

## Deploy to GitHub Pages

1. Initialize and push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial Heritage AI prototype"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. In your GitHub repository **Settings → Pages**, set **Source** to `Deploy from a branch` (`main` / `/ (root)`).
3. Access the live HTTPS site (HTTPS also enables `navigator.mediaDevices.getUserMedia` camera access and Service Worker caching on mobile devices).
