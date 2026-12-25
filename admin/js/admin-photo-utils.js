/* ============================================================
   HJY ADMIN — photo candidate + pending preview utilities
   Extracted from admin.js to keep the core smaller and make the
   image fallback bounded (no hundreds of probe URLs per product).
   ============================================================ */
window.PHOTO_SUBDIRS = [
  '',
  'BATT-LI','add','bike-battery','bms','electroincs','electroincs/cells','eva','inverter','our-prod',
  'qiachip','qiachip/home-smart-eq','qiachip/power-supply','qiachip/reciver-remote','qiachip/remote-a','qiachip/remote-b','qiachip/wifi-qiachip',
  'sensor-smart','smart-home-wifi','wifi-smart-home'
];
window.PHOTO_EXTS = ['.webp', '.jpg', '.jpeg', '.png', '.avif'];

function genPhotoCandidates(code, photoField, idx = 0) {
  const list = [];
  const seen = new Set();
  const add = (u) => {
    if (!u) return;
    const s = String(u);
    if (seen.has(s)) return;
    seen.add(s);
    list.push(s);
  };
  const cleanName = (value) => String(value || '').trim()
    .replace(/^.*[\\/]/, '')
    .replace(/\.(webp|jpe?g|png|avif)$/i, '')
    .trim();

  const photoNames = String(photoField || '').split(',').map((s) => s.trim()).filter(Boolean);
  const targetName = cleanName(photoNames[idx] || (idx === 0 ? code : `${code}-${idx}`));
  const sourceNames = [];
  const addName = (n) => {
    const c = cleanName(n);
    if (!c) return;
    if (sourceNames.some((x) => x.toLowerCase() === c.toLowerCase())) return;
    sourceNames.push(c);
  };
  addName(targetName);
  if (idx === 0 && code) {
    addName(code);
    addName(`${code}-1`); // secondary fallback when the primary is missing
  }

  const variants = [];
  for (const n of sourceNames) {
    for (const v of [n, n.toUpperCase(), n.toLowerCase()]) {
      if (v && !variants.some((x) => x.toLowerCase() === v.toLowerCase())) variants.push(v);
    }
  }

  let rawBase = '';
  try {
    const cfg = GH.getCfg();
    const parts = String(cfg.repo || '').split('/');
    if (parts.length >= 2) {
      rawBase = `https://raw.githubusercontent.com/${encodeURIComponent(parts[0])}/${encodeURIComponent(parts[1])}/${encodeURIComponent(cfg.branch || 'main')}`;
    }
  } catch {}

  // 1) Authoritative photo index first (local + GitHub raw).
  let indexedCount = 0;
  try {
    const mp = App.photoIndexMap;
    if (mp instanceof Map && mp.size) {
      for (const v of variants) {
        const arr = mp.get(v.toLowerCase());
        if (!Array.isArray(arr)) continue;
        for (const rel of arr) {
          if (!rel) continue;
          const local = '../' + String(rel).replace(/^\/+/, '');
          add(local);
          if (rawBase) add(rawBase + '/' + String(rel).replace(/^\/+/, ''));
          indexedCount++;
        }
      }
    }
  } catch {}

  // 2) Small direct fallback (root photo folder only). This keeps the
  //    candidate list small even before the photo index finishes loading.
  if (!indexedCount) {
    for (const v of variants.slice(0, 3)) {
      for (const ext of (window.PHOTO_EXTS || ['.webp'])) {
        const rel = `photo/${v}${ext}`;
        add('../' + rel);
        if (rawBase) add(rawBase + '/' + rel);
      }
    }
  } else {
    // A couple of direct root URLs cover freshly uploaded files that are
    // not in the index yet, without inflating every table row.
    for (const v of variants.slice(0, 2)) {
      for (const ext of ['.webp', '.jpg', '.jpeg']) {
        const rel = `photo/${v}${ext}`;
        add('../' + rel);
        if (rawBase) add(rawBase + '/' + rel);
      }
    }
  }

  // Hard cap: a single image never needs hundreds of probes.
  return list.slice(0, 24);
}

function pendingProductPhotoData(name) {
  const clean = String(name || '').replace(/\.webp$/i, '').trim().toLowerCase();
  if (!clean) return '';
  const up = (App.photoUploads || []).find((x) => {
    const p = String(x?.path || '');
    if (!/^photo\//i.test(p)) return false;
    const base = p.split('/').pop().replace(/\.webp$/i, '').trim().toLowerCase();
    return base === clean;
  });
  return up ? 'data:image/webp;base64,' + up.base64 : '';
}

function adminPhotoSrcWithBust(src) {
  const s = String(src || '');
  if (!s || /^(data:|blob:)/i.test(s)) return s;
  const v = App.photoCacheBust || Date.now();
  return s + (s.includes('?') ? '&' : '?') + 'v=' + encodeURIComponent(String(v));
}

window.__adminImgFallback = function (img) {
  try {
    if (!(img instanceof HTMLImageElement)) return;
    const raw = img.getAttribute('data-src-list');
    const list = raw ? JSON.parse(raw) : [];
    const idx = Number(img.getAttribute('data-src-idx') || '0');
    if (!Array.isArray(list) || list.length === 0 || idx >= list.length - 1) {
      img.onerror = null;
      img.src = window.NO_IMG_SVG || '';
      return;
    }
    img.setAttribute('data-src-idx', String(idx + 1));
    img.src = String(list[idx + 1]);
  } catch {
    img.onerror = null;
    img.src = window.NO_IMG_SVG || '';
  }
};
