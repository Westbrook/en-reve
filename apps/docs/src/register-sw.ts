/**
 * Registers the build-versioned docs Service Worker after `window.load` so it
 * adds zero startup/LCP overhead and stays inactive during SSR or theme-preview
 * iframe captures.
 */
export function registerDocsServiceWorker(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  if (new URLSearchParams(window.location.search).has('theme-preview')) return;
  const base = import.meta.env.BASE_URL || '/';
  const register = () => {
    void navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => {});
  };
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, { once: true });
}
