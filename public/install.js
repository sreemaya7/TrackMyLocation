// Asks Android browser visitors: download the app, or continue here.
(() => {
  const inApp = matchMedia('(display-mode: standalone)').matches || document.referrer.startsWith('android-app://');
  if (inApp) { try { sessionStorage.setItem('inApp', '1'); } catch {} return; }
  try { if (sessionStorage.getItem('inApp') || sessionStorage.getItem('useBrowser')) return; } catch {}
  if (!/android/i.test(navigator.userAgent)) return;

  const box = document.createElement('div');
  box.setAttribute('role', 'dialog');
  box.style.cssText = 'position:fixed;inset:0;z-index:100000;background:#f4f8f6;color:#10291f;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:24px;text-align:center;font:18px system-ui,sans-serif';
  box.innerHTML = '<h2 style="margin:0">Trip Tracker</h2><p style="margin:0">How would you like to use it?</p>' +
    '<a href="/trip-tracker.apk" download style="padding:16px;border-radius:8px;background:#14624a;color:#fff;text-decoration:none">Download Android app (APK)</a>' +
    '<button style="padding:16px;border-radius:8px;border:2px solid #14624a;background:none;color:#14624a;font:inherit">Continue in browser</button>';
  box.querySelector('button').onclick = () => { try { sessionStorage.setItem('useBrowser', '1'); } catch {} box.remove(); };
  document.body.append(box);
})();
