import { useAnatoLabStore } from '../store/useAnatoLabStore';

const WARM_CACHE_URLS = [
  '/models/manifest.json',
  '/draco/draco_wasm_wrapper.js',
  '/draco/draco_decoder.wasm',
  '/models/brain.glb',
  '/models/skeletal.glb',
  '/models/cardiovascular.glb',
];

let listenerAttached = false;

/**
 * Registers AnatoLab's persistent Cache-First Service Worker (`/sw.js`) for
 * `*.glb`, `manifest.json`, and `/draco/*` assets (`anatolab-models-v1`).
 */
export function registerModelCacheServiceWorker(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  if (!listenerAttached) {
    listenerAttached = true;
    navigator.serviceWorker.addEventListener('message', (event) => {
      const data = event.data;
      if (data && data.type === 'ANATOLAB_CACHE_HIT') {
        useAnatoLabStore.getState().markOfflineCacheHit();
      }
    });
  }

  const wasUncontrolled = !navigator.serviceWorker.controller;

  navigator.serviceWorker
    .register('/sw.js', { scope: '/' })
    .then(() => {
      if (!wasUncontrolled) return;
      const scheduleWarm = () => {
        window.setTimeout(() => {
          navigator.serviceWorker.ready
            .then((reg) => {
              const target = reg.active ?? navigator.serviceWorker.controller;
              target?.postMessage({
                type: 'ANATOLAB_WARM_CACHE',
                urls: WARM_CACHE_URLS,
              });
            })
            .catch(() => {
              // Ignore service worker ready errors
            });
        }, 2000);
      };

      if (document.readyState === 'complete') {
        scheduleWarm();
      } else {
        window.addEventListener('load', scheduleWarm, { once: true });
      }
    })
    .catch(() => {
      // Service Worker unavailable (e.g., restricted context) — app still works online
    });
}
