/* MEIKYOSHISUI Service Worker — cache-first for same-origin GET.
   Bump CACHE_VERSION on every release so clients pick up new files. */
const CACHE_VERSION = 'meikyoshisui-v51-20261218';
const CORE = [
 "./",
 "./index.html",
 "./styles.css",
 "./styles-readable.css",
 "./styles-modern.css",
 "./manifest.webmanifest",
 "./icon.svg",
 "./assets/varelser-logo.png",
 "./assets/varelser-emblem.png",
 "./js/00-oscilloscope.js",
 "./js/01-euclidean.js",
 "./js/02-pcset.js",
 "./js/03-negative-harmony.js",
 "./js/04-twelve-tone.js",
 "./js/05-integral-serialism.js",
 "./js/06-boids.js",
 "./js/07-sieve.js",
 "./js/08-lorenz.js",
 "./js/09-cellular-automaton.js",
 "./js/10-rubato.js",
 "./js/11-markov.js",
 "./js/12-lsystem.js",
 "./js/13-humanizer.js",
 "./js/14-music-data.js",
 "./js/15-midi-core.js",
 "./js/16-layer-generators.js",
 "./js/17-ui-state.js",
 "./js/18-solfeggio.js",
 "./js/19-binaural.js",
 "./js/20-comp-tuning.js",
 "./js/21-engine-control.js",
 "./js/22-ui-functions.js",
 "./js/23-init.js",
 "./js/24-spectral.js",
 "./js/25-chord-progression.js",
 "./js/26-scale-mutation.js",
 "./js/27-cc-automation.js",
 "./js/28-midi-preview.js",
 "./js/29-state-persist.js",
 "./js/30-neo-riemannian.js",
 "./js/31-voice-leading.js",
 "./js/32-just-intonation.js",
 "./js/33-rhythmic-canons.js",
 "./js/34-conductor-viz.js",
 "./js/35-init-conductor-viz.js",
 "./js/36-init-just-intonation.js",
 "./js/37-init-rhythmic-canons.js",
 "./js/38-init-neo-riemannian.js",
 "./js/39-init-chord-progression.js",
 "./js/40-init-scale-mutation.js",
 "./js/41-init-pc-sim-map.js",
 "./js/42-init-attractor.js",
 "./js/43-init-cc-automation.js",
 "./js/44-init-state-persist.js",
 "./js/45-init-midi-preview.js",
 "./js/46-init-seed-ui.js",
 "./js/47-init-ab-ui.js",
 "./js/48-init-humanizer.js",
 "./js/49-init-lsystem.js",
 "./js/50-init-markov.js",
 "./js/51-init-lorenz-legacy.js",
 "./js/52-init-rubato.js",
 "./js/53-init-cellular-automaton.js",
 "./js/54-init-boids.js",
 "./js/55-init-sieve.js",
 "./js/56-init-integral-serialism.js",
 "./js/57-init-mpe.js",
 "./js/58-init-macro.js",
 "./js/59-init-euclidean.js",
 "./js/60-init-gate-resolution.js",
 "./js/61-init-comp-tuning.js",
 "./js/62-init-binaural.js",
 "./js/63-init-multi-export.js",
 "./js/64-init-spectral.js",
 "./js/65-midi-input.js",
 "./js/66-spectral-harmony.js",
 "./js/67-osc-export.js",
 "./js/68-musicxml-export.js",
 "./js/69-ui-preferences.js",
 "./js/70-theory-pack.js",
 "./js/71-progression-suggest.js",
 "./js/72-midi-capture.js",
 "./js/73-tuning-sections.js",
 "./js/74-scala.js",
 "./js/75-output-osc.js",
 "./js/76-engine-ui.js",
 "./js/77-dom-init.js",
 "./js/78-tooltips.js",
 "./js/79-ai-bridge.js",
 "./js/80-daw-link.js",
 "./js/81-creative-tools.js",
 "./js/82-render-tools.js",
 "./js/83-app-extras.js",
 "./js/84-noise-ui.js",
 "./js/95-lien-layout.js",
 "./js/96-family-flyouts.js",
 "./js/89-theory-pack-common.js",
 "./js/85-theory-pack-3.js",
 "./js/86-theory-pack-4.js",
 "./js/87-theory-pack-5.js",
 "./js/88-theory-pack-6.js",
 "./js/90-patch-shared.js",
 "./js/91-patch-engine-fixes.js",
 "./js/92-patch-state-ui.js",
 "./js/93-visualizer.js",
 "./js/94-platform.js",
 "./js/97-focus-cmdk.js",
 "./js/98-expression-pack.js",
 "./js/104-runtime-fixes.js",
 "./js/105-studio-features.js",
 "./js/106-cc-freehand.js",
 "./js/107-gen-worker.js",
 "./js/100-free-edition.js",
 "./js/108-dot328-features.js",
 "./js/109-mk2-features.js",
 "./js/meikyo05-playability.mjs",
 "./js/meikyo13-similarity-map.mjs",
 "./js/meikyo19-replay-capsule.mjs",
 "./js/meikyo20-practice-sheet.mjs",
 "./js/meikyo03-elites.mjs",
 "./js/meikyo04-timing.mjs",
 "./js/meikyo12-motif.mjs",
 "./js/meikyo16-pitch-audit.mjs",
 "./js/meikyo01-infill.mjs",
 "./js/meikyo02-recall.mjs",
 "./js/meikyo17-midi-clip.mjs",
 "./js/meikyo18-dawproject.mjs",
 "./js/meikyo08-search-scoring.mjs",
 "./js/meikyo09-opfs-scratch.mjs",
 "./js/meikyo10-live-timing.mjs",
 "./js/meikyo06-local-pitch.mjs",
 "./js/meikyo14-score-reader.mjs",
 "./js/meikyo07-constraint-draft.mjs",
 "./js/meikyo15-branch.mjs",
 "./js/meikyo11-trace.mjs",
 "./js/mk2-tail-preview.mjs",
 "./js/mk2-rest-reservation.mjs",
 "./js/mk2-phase-meeting.mjs",
 "./js/gen-worker.js",
 "./js/99-varelser-link.js",
 "./js/101-studio-resonance.js",
 "./js/102-studio-freedom.js",
 "./js/103-studio-dock.js"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_VERSION).then(async c => {
    try { await c.addAll(CORE); }
    catch (err) {
      /* One missing optional asset must not fail the whole install:
         fall back to per-item caching and log what could not be cached. */
      const results = await Promise.allSettled(CORE.map(u => c.add(u)));
      results.forEach((r, i) => { if (r.status === 'rejected') console.warn('[sw] precache failed:', CORE[i], String(r.reason && r.reason.message || r.reason)); });
    }
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('meikyoshisui-') && k !== CACHE_VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const CORE_SET = new Set(CORE.map(p => new URL(p, self.registration.scope).pathname));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  /* Runtime caching is limited to the precache allowlist (CORE), without
     query strings, and never for no-store responses. Arbitrary same-origin
     GET responses (share links, dynamic data) are not persisted. */
  const cacheable = CORE_SET.has(url.pathname) && !url.search;
  e.respondWith(caches.open(CACHE_VERSION).then(cache => cache.match(e.request)).then(hit => hit || fetch(e.request).then(res => {
    if (cacheable && res && res.ok && res.type === 'basic' && !/no-store/.test(res.headers.get('Cache-Control') || '')) {
      const copy = res.clone();
      /* Tie the write to the fetch event lifetime so the worker is not
         terminated before the put completes; failures are logged. */
      e.waitUntil(caches.open(CACHE_VERSION).then(c => c.put(e.request, copy)).catch(err => console.warn('[sw] runtime cache put failed:', String(err && err.message || err))));
    }
    return res;
  }).catch(() => {
    if (e.request.mode === 'navigate') return caches.open(CACHE_VERSION).then(c => c.match('./index.html'));
    return new Response('', { status: 504, statusText: 'Offline' });
  })));
});
