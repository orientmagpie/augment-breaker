// 안전한 localStorage 접근 헬퍼
function safeGetStorage(key, fallback = null) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSetStorage(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch (e) {}
}

function safeGetJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

// 커스텀 네온 벡터 SVG 아이콘 라이브러리 (중복 없도록 고유 아이콘 배정)
const SVG_ICONS = {
  multiball: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="6.5" r="3.5" fill="#00ffcc" fill-opacity="0.25" stroke="#00ffcc" stroke-width="1.8"/><circle cx="6.8" cy="16.5" r="3.5" fill="#00ffcc" fill-opacity="0.25" stroke="#00ffcc" stroke-width="1.8"/><circle cx="17.2" cy="16.5" r="3.5" fill="#00ffcc" fill-opacity="0.25" stroke="#00ffcc" stroke-width="1.8"/><path d="M12 10v3.2M12 13.2L9.2 15M12 13.2l2.8 1.8" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" fill="none"><path d="M12.5 2.5C13.5 6.5 18 8.5 18 14a6 6 0 1 1-12 0c0-2.8 1.5-5 3.2-6.5-.2 2 .8 3.2 2 3.2-.5-2.8.5-5.7 1.3-8.2Z" fill="#ff6b35" fill-opacity="0.3" stroke="#ff6b35" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 18.5a2.5 2.5 0 0 0 2.5-2.5c0-1.5-1.5-2.5-2.5-4-1 1.5-2.5 2.5-2.5 4A2.5 2.5 0 0 0 12 18.5Z" fill="#ffcc00"/></svg>`,
  lightning: `<svg viewBox="0 0 24 24" fill="none"><path d="M13.5 2L5 13.5h6.5L10.5 22 19 10.5h-6.5L13.5 2Z" fill="#38bdf8" fill-opacity="0.3" stroke="#7dd3fc" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  turret: `<svg viewBox="0 0 24 24" fill="none"><rect x="7.5" y="3" width="3" height="8" rx="1" fill="#ffcc00"/><rect x="13.5" y="3" width="3" height="8" rx="1" fill="#ffcc00"/><path d="M5 12.5A2.5 2.5 0 0 1 7.5 10h9a2.5 2.5 0 0 1 2.5 2.5V18H5v-5.5Z" fill="#00ffcc" fill-opacity="0.25" stroke="#00ffcc" stroke-width="1.8"/><rect x="3" y="18" width="18" height="3" rx="1.5" fill="#00ffcc"/></svg>`,
  shockwave: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 16a8 8 0 0 1 16 0" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><path d="M7.5 17.5a4.5 4.5 0 0 1 9 0" stroke="#00ffcc" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="18.5" r="2" fill="#e0f2fe"/><path d="M12 4v5M7 6.5l2.5 3.5M17 6.5l-2.5 3.5" stroke="#7dd3fc" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  overdrive: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 17l6-6 6 6" stroke="#00ffcc" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 11.5l6-6 6 6" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 20.5h6" stroke="#ffcc00" stroke-width="2" stroke-linecap="round"/></svg>`,
  aegis: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.8L4.5 6v5.8c0 4.9 3.2 8.8 7.5 10 4.3-1.2 7.5-5.1 7.5-10V6L12 2.8Z" fill="#00ffcc" fill-opacity="0.22" stroke="#00ffcc" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 7v9M8.5 11.5h7" stroke="#e0f2fe" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  seeker: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l3.5 6v7l-3.5 3-3.5-3V9L12 3Z" fill="#38bdf8" fill-opacity="0.3" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 14l-3 3.5h3M15.5 14l3 3.5h-3" stroke="#ff3b5c" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="10" r="1.4" fill="#ffcc00"/></svg>`,

  supernova: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="5" fill="#ff6b35" stroke="#ffcc00" stroke-width="1.8"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M19.1 4.9l-2.2 2.2M7.1 16.9l-2.2 2.2" stroke="#ff3b5c" stroke-width="2" stroke-linecap="round"/></svg>`,
  plasmaStorm: `<svg viewBox="0 0 24 24" fill="none"><path d="M13 2L6 12h5l-1 10 8-11h-5l0-9Z" fill="#ff3b5c" fill-opacity="0.35" stroke="#ff3b5c" stroke-width="1.8" stroke-linejoin="round"/><circle cx="5" cy="6" r="1.5" fill="#00ffcc"/><circle cx="19" cy="18" r="1.5" fill="#00ffcc"/></svg>`,
  dimensionCrush: `<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-25 12 12)" stroke="#c084fc" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(25 12 12)" stroke="#00ffcc" stroke-width="1.8"/><circle cx="12" cy="12" r="2.8" fill="#ff3b5c"/></svg>`,
  aegisBarrage: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3L5 6v5.2c0 4.3 2.9 7.8 7 9 4.1-1.2 7-4.7 7-9V6l-7-3Z" fill="#ff3b5c" fill-opacity="0.25" stroke="#ff3b5c" stroke-width="1.8"/><path d="M9 11l3-4 3 4M12 7v8" stroke="#ffcc00" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  emblem: `<svg viewBox="0 0 48 48" fill="none"><path d="M24 4L41 13v16c0 9.5-7.2 15.2-17 17-9.8-1.8-17-7.5-17-17V13L24 4Z" fill="#00ffcc" fill-opacity="0.14" stroke="#00ffcc" stroke-width="2.4" stroke-linejoin="round"/><path d="M15 31L33 13M33 31L15 13" stroke="#ff3b5c" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="22" r="5.5" fill="#ffcc00" stroke="#fff" stroke-width="1.6"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 5l12 7-12 7V5Z" fill="#041014" stroke="#041014" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" fill="none"><rect x="6.5" y="5" width="3.8" height="14" rx="1.2" fill="currentColor"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.2" fill="currentColor"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4v-5.5h-5v5.5h-4A1.5 1.5 0 0 1 4 19v-8.5Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  keyboard: `<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="5.5" width="19" height="13" rx="2.5" fill="#ffcc00" fill-opacity="0.16" stroke="#ffcc00" stroke-width="1.8"/><path d="M6 9.5h2M10 9.5h2M14 9.5h2M18 9.5h.5M6 12.5h2M10 12.5h2M14 12.5h2M7.5 15.5h9" stroke="#fde047" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  coin: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" fill="#fef08a" fill-opacity="0.24" stroke="#fde047" stroke-width="2"/><circle cx="12" cy="12" r="5.2" stroke="#fef9c3" stroke-width="1.3"/><path d="M12 8v8M9.8 10.2h4.4" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  shop: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 9.5L5.5 4.5h13L20 9.5" stroke="#ffcc00" stroke-width="1.8" stroke-linejoin="round"/><path d="M3.5 9.5a2.8 2.8 0 0 0 5.6 0 2.8 2.8 0 0 0 5.8 0 2.8 2.8 0 0 0 5.6 0" stroke="#ffcc00" stroke-width="1.7"/><path d="M5.5 11.5V19.5h13v-8" stroke="#fde047" stroke-width="1.7" stroke-linejoin="round"/><rect x="10" y="14" width="4" height="5.5" fill="#ffcc00" fill-opacity="0.35"/></svg>`,
  inventory: `<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="14.5" rx="2.2" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-width="1.8"/><path d="M3.5 10h17M9 5v5M15 5v5" stroke="#7dd3fc" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1.7"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1.7"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1.7"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1.7"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5l2.2 6.8L21 11.5l-6.8 2.2L12 20.5l-2.2-6.8L3 11.5l6.8-2.2L12 2.5Z" fill="#00ffcc" fill-opacity="0.28" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  paddleWide: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="10" width="18" height="4" rx="2" fill="#00ffcc" fill-opacity="0.35" stroke="#00ffcc" stroke-width="1.7"/><path d="M6 6L3 8.5 6 11M18 6l3 2.5L18 11" stroke="#ffcc00" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  soundOn: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 9.5h3.5L13 5.5v13l-4.5-4H5v-5Z" fill="#00ffcc" fill-opacity="0.28" stroke="#00ffcc" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="#00ffcc" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  soundOff: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 9.5h3.5L13 5.5v13l-4.5-4H5v-5Z" fill="#64748b" fill-opacity="0.25" stroke="#64748b" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 9.5l4.5 5M21 9.5l-4.5 5" stroke="#ff3b5c" stroke-width="1.8" stroke-linecap="round"/></svg>`,

  trophy: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 4h10v6a5 5 0 0 1-10 0V4Z" fill="#ffcc00" fill-opacity="0.28" stroke="#ffcc00" stroke-width="1.8"/><path d="M7 6H4.5A1.5 1.5 0 0 0 3 7.5v1A3.5 3.5 0 0 0 6.5 12H7M17 6h2.5A1.5 1.5 0 0 1 21 7.5v1a3.5 3.5 0 0 1-3.5 3.5H17" stroke="#ffcc00" stroke-width="1.6"/><path d="M12 15v4M8.5 19.5h7" stroke="#ffcc00" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  codex: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" fill="#00ffcc" fill-opacity="0.2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" stroke="currentColor" stroke-width="1.6"/><path d="M9 7.5h6M9 11h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  crown: `<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 17.5L5 7l4.5 4.5L12 5.5l2.5 6L19 7l1.5 10.5h-17Z" fill="#ffcc00" fill-opacity="0.3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  sword: `<svg viewBox="0 0 24 24" fill="none"><path d="M14.5 4.5L19.5 4.5 19.5 9.5 10 19l-5-5 9.5-9.5Z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M4.5 19.5l3-3M6.5 12.5l5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="#334155" fill-opacity="0.45" stroke="#64748b" stroke-width="1.8"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="#64748b" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.3" fill="#94a3b8"/></svg>`,
  unknown: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4" stroke="#64748b" stroke-width="1.7" stroke-dasharray="3 2"/><path d="M9.8 9.5a2.3 2.3 0 0 1 4.4.8c0 1.5-2.2 2-2.2 3.4" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17" r="1.1" fill="#94a3b8"/></svg>`,
  gear: `<svg viewBox="0 0 24 24" fill="none"><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" fill="#00ffcc" fill-opacity="0.18" stroke="#00ffcc" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" stroke="#00ffcc" stroke-width="1.8"/></svg>`,
  sprout: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 20v-8M12 12c0-4 3.5-6.5 7-6.5 0 4-2.5 6.5-7 6.5ZM12 14c0-3.2-2.8-5.2-5.8-5.2 0 3.2 2.2 5.2 5.8 5.2Z" fill="#00ffcc" fill-opacity="0.25" stroke="#00ffcc" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.9L12 3Z" fill="#ffcc00" fill-opacity="0.3" stroke="#ffcc00" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  starCluster: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l2.2 4.5 5 .7-3.6 3.5.8 5-4.4-2.3-4.4 2.3.8-5-3.6-3.5 5-.7L12 3Z" fill="#ffcc00" fill-opacity="0.35" stroke="#ffcc00" stroke-width="1.7" stroke-linejoin="round"/><circle cx="5" cy="18" r="1.4" fill="#00ffcc"/><circle cx="19" cy="18" r="1.4" fill="#00ffcc"/></svg>`,

  rerollDice: `<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="17" height="17" rx="3.5" fill="#38bdf8" fill-opacity="0.22" stroke="#38bdf8" stroke-width="1.8"/><circle cx="8.5" cy="8.5" r="1.5" fill="#fff"/><circle cx="15.5" cy="15.5" r="1.5" fill="#fff"/><circle cx="12" cy="12" r="1.5" fill="#00ffcc"/></svg>`,
  feverGem: `<svg viewBox="0 0 24 24" fill="none"><polygon points="12,2.5 20.5,9 12,21.5 3.5,9" fill="#ffcc00" fill-opacity="0.32" stroke="#ffcc00" stroke-width="1.8" stroke-linejoin="round"/><path d="M3.5 9h17M12 2.5L8.5 9l3.5 12.5L15.5 9 12 2.5Z" stroke="#fde047" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  drillBit: `<svg viewBox="0 0 24 24" fill="none"><path d="M8 4h8l-1.5 5h-5L8 4Z" fill="#fb923c" fill-opacity="0.35" stroke="#fb923c" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.5 9h5l-1 5h-3l-1-5ZM10.5 14h3L12 20.5 10.5 14Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  reviveHeart: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 20.5s-8-5.2-8-11.2A4.3 4.3 0 0 1 12 6.6a4.3 4.3 0 0 1 8 2.7c0 6-8 11.2-8 11.2Z" fill="#ff3b5c" fill-opacity="0.28" stroke="#ff3b5c" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9v5M9.5 11.5h5" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  fxRing: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" stroke="#00ffcc" stroke-width="1.8"/><circle cx="12" cy="12" r="8.2" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3"/></svg>`,
  fxPixel: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="6" height="6" fill="#ff3b5c"/><rect x="14" y="4" width="6" height="6" fill="#ffcc00"/><rect x="9" y="9" width="6" height="6" fill="#00ffcc"/><rect x="4" y="14" width="6" height="6" fill="#38bdf8"/><rect x="14" y="14" width="6" height="6" fill="#c084fc"/></svg>`
};

function iconHtml(key, extraClass = '') {
  const svg = SVG_ICONS[key] || SVG_ICONS.unknown;
  return `<span class="svg-icon ${extraClass}">${svg}</span>`;
}

// 정적 UI 아이콘 바인딩
document.getElementById('btn-icon-shop').innerHTML = iconHtml('shop');
document.getElementById('btn-icon-pause').innerHTML = iconHtml('pause');
document.getElementById('hdr-icon-shop').innerHTML = iconHtml('shop');
document.getElementById('hdr-icon-inv').innerHTML = iconHtml('inventory');
document.getElementById('hdr-icon-codex').innerHTML = iconHtml('codex');
document.getElementById('hdr-icon-ach').innerHTML = iconHtml('trophy');
document.getElementById('hdr-icon-gear').innerHTML = iconHtml('gear');
document.getElementById('hdr-icon-keyboard').innerHTML = iconHtml('keyboard');
document.getElementById('btn-icon-keyboard').innerHTML = iconHtml('keyboard');
document.getElementById('tab-icon-skills').innerHTML = iconHtml('sword');
document.getElementById('tab-icon-evos').innerHTML = iconHtml('crown');
document.getElementById('snav-icon-all').innerHTML = iconHtml('grid');
document.getElementById('snav-icon-upgrades').innerHTML = iconHtml('overdrive');
document.getElementById('snav-icon-consumables').innerHTML = iconHtml('reviveHeart');
document.getElementById('snav-icon-skins').innerHTML = iconHtml('paddleWide');
document.getElementById('snav-icon-effects').innerHTML = iconHtml('fxPixel');
document.getElementById('tab-icon-inv-skins').innerHTML = iconHtml('paddleWide');
document.getElementById('tab-icon-inv-effects').innerHTML = iconHtml('fxPixel');
document.getElementById('lbl-icon-skill').innerHTML = iconHtml('sword');
document.getElementById('aug-shop-icon').innerHTML = iconHtml('shop');
document.getElementById('title-emblem').innerHTML = iconHtml('emblem');
document.getElementById('menu-icon-play').innerHTML = iconHtml('play');
document.getElementById('menu-icon-shop').innerHTML = iconHtml('shop');
document.getElementById('menu-icon-inv').innerHTML = iconHtml('inventory');
document.getElementById('menu-icon-codex').innerHTML = iconHtml('codex');
document.getElementById('menu-icon-ach').innerHTML = iconHtml('trophy');
document.getElementById('menu-icon-gear').innerHTML = iconHtml('gear');
document.getElementById('pause-icon-play').innerHTML = iconHtml('play');
document.getElementById('pause-icon-shop').innerHTML = iconHtml('shop');
document.getElementById('pause-icon-inv').innerHTML = iconHtml('inventory');
document.getElementById('pause-icon-codex').innerHTML = iconHtml('codex');
document.getElementById('pause-icon-gear').innerHTML = iconHtml('gear');
document.getElementById('pause-icon-home').innerHTML = iconHtml('home');

// Web Audio API 신스 사운드 엔진
let isMuted = safeGetStorage('bb_muted', 'false') === 'true';
let audioCtx = null;
let lastSoundTime = {};

function ensureAudioCtx() {
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  } catch (e) {
    audioCtx = null;
  }
}

function canPlaySound(key, minGapMs = 35) {
  if (isMuted) return false;
  ensureAudioCtx();
  if (!audioCtx) return false;
  const now = performance.now();
  if (lastSoundTime[key] && now - lastSoundTime[key] < minGapMs) return false;
  lastSoundTime[key] = now;
  return true;
}

function playTone(freq, endFreq, duration, type = 'triangle', gainVal = 0.09, delay = 0) {
  if (!audioCtx) return;
  try {
    const t = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + duration);
    }
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(gainVal, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.01);
  } catch (e) {}
}

const SFX = {
  gameStart() {
    if (!canPlaySound('start', 80)) return;
    playTone(330, 440, 0.08, 'triangle', 0.12, 0);
    playTone(440, 660, 0.09, 'triangle', 0.12, 0.07);
    playTone(660, 880, 0.18, 'triangle', 0.14, 0.14);
  },
  countdownTick(isGo = false) {
    if (!canPlaySound('tick', 100)) return;
    if (isGo) {
      playTone(660, 990, 0.16, 'triangle', 0.13);
    } else {
      playTone(440, 440, 0.09, 'sine', 0.10);
    }
  },
  paddle() {
    if (!canPlaySound('paddle', 40)) return;
    playTone(260, 440, 0.075, 'triangle', 0.11);
  },
  brickHit(combo = 0) {
    if (!canPlaySound('hit', 28)) return;
    const base = Math.min(340 + combo * 24, 920);
    playTone(base, base * 1.15, 0.055, 'sine', 0.08);
  },
  brickBreak(combo = 0) {
    if (!canPlaySound('break', 25)) return;
    const base = Math.min(480 + combo * 30, 1200);
    playTone(base, base * 1.45, 0.09, 'triangle', 0.11);
    playTone(150, 55, 0.10, 'sine', 0.10);
  },
  steel() {
    if (!canPlaySound('steel', 45)) return;
    playTone(980, 720, 0.06, 'square', 0.05);
  },
  laser() {
    if (!canPlaySound('laser', 55)) return;
    playTone(880, 320, 0.065, 'sawtooth', 0.045);
  },
  explosion() {
    if (!canPlaySound('boom', 70)) return;
    playTone(135, 34, 0.24, 'sawtooth', 0.14);
    playTone(95, 28, 0.26, 'sine', 0.15);
  },
  lightning() {
    if (!canPlaySound('zap', 55)) return;
    playTone(1150, 420, 0.08, 'square', 0.05);
  },
  shield() {
    if (!canPlaySound('shield', 80)) return;
    playTone(320, 760, 0.18, 'sine', 0.13);
    playTone(480, 960, 0.18, 'triangle', 0.09, 0.04);
  },
  buy() {
    if (!canPlaySound('buy', 40)) return;
    playTone(987.77, 987.77, 0.07, 'sine', 0.11, 0);
    playTone(1318.51, 1318.51, 0.16, 'sine', 0.12, 0.065);
  },
  levelUp(isEvo = false) {
    if (!canPlaySound('lvl', 50)) return;
    if (isEvo) {
      playTone(523.25, 523.25, 0.09, 'triangle', 0.12, 0);
      playTone(659.25, 659.25, 0.09, 'triangle', 0.12, 0.07);
      playTone(783.99, 783.99, 0.09, 'triangle', 0.12, 0.14);
      playTone(1046.50, 1174.66, 0.26, 'triangle', 0.14, 0.21);
    } else {
      playTone(523.25, 523.25, 0.08, 'triangle', 0.11, 0);
      playTone(659.25, 659.25, 0.08, 'triangle', 0.11, 0.06);
      playTone(783.99, 783.99, 0.16, 'triangle', 0.12, 0.12);
    }
  },
  gameOver() {
    if (!canPlaySound('over', 100)) return;
    playTone(380, 290, 0.14, 'sawtooth', 0.10, 0);
    playTone(280, 190, 0.16, 'sawtooth', 0.10, 0.13);
    playTone(180, 85, 0.30, 'sawtooth', 0.11, 0.27);
  }
};

const soundToggleBtn = document.getElementById('toggle-sound');
const soundIconEl = document.getElementById('btn-icon-sound');

function updateSoundButtonUI() {
  soundIconEl.innerHTML = iconHtml(isMuted ? 'soundOff' : 'soundOn');
  if (isMuted) soundToggleBtn.classList.add('muted');
  else soundToggleBtn.classList.remove('muted');
}
updateSoundButtonUI();

soundToggleBtn.addEventListener('click', () => {
  isMuted = !isMuted;
  safeSetStorage('bb_muted', String(isMuted));
  updateSoundButtonUI();
  if (!isMuted) {
    ensureAudioCtx();
    SFX.buy();
  }
});

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const LOGICAL_WIDTH = 480;
const LOGICAL_HEIGHT = 640;
const MAX_BALLS = 20;
const MAX_SKILL_LV = 4;

function setupHiDPICanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = LOGICAL_WIDTH * dpr;
  canvas.height = LOGICAL_HEIGHT * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
setupHiDPICanvas();

function drawRoundedRect(context, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + w - radius, y);
  context.quadraticCurveTo(x + w, y, x + w, y + radius);
  context.lineTo(x + w, y + h - radius);
  context.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  context.lineTo(x + radius, y + h);
  context.quadraticCurveTo(x, y + h, x, y + h - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

// 영구 보유 골드 및 게임 상태 변수
let gold = Math.max(0, parseInt(safeGetStorage('bb_gold_v1', '0'), 10) || 0);
let totalRunCoins = 0;
let stage = 1;
let gameState = 'title';
let isPaused = false;
let isCountingDown = false;
let countdownTimerId = null;
let countdownIntervalId = null;
let isCodexOpen = false;
let isAchievementOpen = false;
let isShopOpen = false;
let isInventoryOpen = false;
let isSettingsOpen = false;
let isKeybindOpen = false;
let currentCodexTab = 'skills';
let currentShopCat = 'all';
let shopSearchQuery = '';
let currentInvTab = 'skins';
let animId = null;
let lastTime = performance.now();
let bricksBrokenCounter = 0;
let comboCount = 0;
let turretCooldown = 0;
let seekerCooldown = 0;
let shieldCount = 0;
let shieldFlashTimer = 0;

function saveGold() {
  safeSetStorage('bb_gold_v1', String(Math.floor(gold)));
}

// 타이틀 배경용 데모 볼
let demoBalls = [
  { x: 110, y: 180, dx: 3.2, dy: 4.1, r: 8, color: '#00ffcc', trail: [] },
  { x: 350, y: 420, dx: -3.6, dy: -3.5, r: 8, color: '#ff3b5c', trail: [] },
  { x: 240, y: 290, dx: 2.8, dy: -4.4, r: 7, color: '#ffcc00', trail: [] }
];

// 타격 연출 상태
let shakeTimer = 0;
let shakeIntensity = 0;
let particles = [];
let floatingTexts = [];

function triggerShake(intensity, durationFrames = 8) {
  if (intensity >= shakeIntensity || shakeTimer <= 0) {
    shakeIntensity = intensity;
    shakeTimer = Math.max(shakeTimer, durationFrames);
  }
}

function spawnBrickParticles(x, y, color, count = 10, sizeBoost = 0) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const spd = 2.0 + Math.random() * 3.8;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd - 1.0,
      size: 3 + sizeBoost + Math.random() * 3,
      color,
      life: 18 + Math.random() * 8,
      maxLife: 26
    });
  }
}

function spawnFloatingText(x, y, text, color = '#ffcc00') {
  floatingTexts.push({
    x,
    y,
    vy: -1.35,
    text,
    color,
    life: 28,
    maxLife: 28
  });
}

// 엔티티 목록
const basePaddleWidth = 98;
const paddle = {
  width: basePaddleWidth,
  height: 14,
  x: (LOGICAL_WIDTH - basePaddleWidth) / 2,
  y: LOGICAL_HEIGHT - 34,
  lastFrameX: (LOGICAL_WIDTH - basePaddleWidth) / 2,
  vx: 0
};
let balls = [];
let lasers = [];
let seekers = [];
let visualEffects = [];
let patrolObstacles = [];

const brickConfig = { rowCount: 1, columnCount: 6, width: 68, height: 22, padding: 8, offsetTop: 52, offsetLeft: 16 };
let bricks = [];

// 8종 공격 스킬 데이터베이스
const SKILLS = [
  {
    id: 'multiball',
    name: '분열탄',
    iconKey: 'multiball',
    hint: '스테이지 시작 시 발사되는 공의 개수를 늘려 물량으로 압박하는 스킬입니다.',
    levels: [
      '매 스테이지 시작 시 추가 공 +1개를 함께 발사합니다.',
      '매 스테이지 시작 시 추가 공 +2개를 함께 발사합니다.',
      '시작 시 추가 공 +3개 발사, 보조 공의 크기와 반발력이 증가합니다.',
      '시작 시 추가 공 +4개 발사, 벽돌 14개 파괴마다 미니 공 1개가 분열합니다.'
    ]
  },
  {
    id: 'flame',
    name: '화염 코어',
    iconKey: 'flame',
    hint: '공 자체의 파괴력을 높이고 맞은 지점 주변에 화염 폭발 피해를 퍼뜨립니다.',
    levels: [
      '공의 기본 파괴력이 +1 증가합니다.',
      '공 파괴력 +2 증가, 벽돌 타격 시 좌우 인접 벽돌에 1 화염 피해를 줍니다.',
      '공 파괴력 +3 증가, 벽돌 타격 시 상하좌우 십자(十字) 범위에 1 화염 피해를 줍니다.',
      '공 파괴력 +4 증가, 좌우에 2·상하에 1 화염 피해를 입히고 공 크기가 커집니다.'
    ]
  },
  {
    id: 'lightning',
    name: '연쇄 번개',
    iconKey: 'lightning',
    hint: '벽돌을 때릴 때마다 전류가 흘러 인근 벽돌들로 연쇄 감전을 일으킵니다.',
    levels: [
      '벽돌 타격 시 35% 확률로 주변 1개 벽돌에 1 감전 피해를 줍니다.',
      '벽돌 타격 시 55% 확률로 주변 1개 벽돌에 1 감전 피해를 줍니다.',
      '벽돌 타격 시 75% 확률로 주변 2개 벽돌에 1 감전 피해를 줍니다.',
      '벽돌 타격 시 90% 확률로 주변 2개 벽돌에 2 감전 피해를 줍니다.'
    ]
  },
  {
    id: 'turret',
    name: '자동 터렛',
    iconKey: 'turret',
    hint: '막대에 장착된 포탑에서 일정 시간마다 위쪽으로 직선 레이저를 자동 사격합니다.',
    levels: [
      '1.4초마다 막대 중앙에서 수직 레이저 1발을 발사합니다. (1 피해)',
      '1.1초마다 막대 양쪽에서 수직 레이저 2발을 발사합니다. (1 피해)',
      '1.0초마다 막대 양쪽에서 수직 레이저 2발을 발사합니다. (1 피해)',
      '0.8초마다 막대 중앙과 양끝에서 레이저 3발을 일제 사격합니다. (2 피해)'
    ]
  },
  {
    id: 'shockwave',
    name: '중력 충격파',
    iconKey: 'shockwave',
    hint: '막대로 공을 받아치는 순간 충격 에너지가 방출되어 부채꼴 탄환을 쏘아 올립니다.',
    levels: [
      '막대로 공을 받아칠 때마다 수직 충격파 탄환 1발을 발사합니다. (1 피해)',
      '막대로 공을 받아칠 때마다 부채꼴 충격파 탄환 3발을 발사합니다. (1 피해)',
      '막대로 공을 받아칠 때마다 강화 충격파 탄환 3발을 발사합니다. (2 피해)',
      '막대로 공을 받아칠 때마다 광역 부채꼴 충격파 탄환 5발을 발사합니다. (2 피해)'
    ]
  },
  {
    id: 'overdrive',
    name: '가속 추진기',
    iconKey: 'overdrive',
    hint: '공의 비행 속도를 끌어올리고, 막대를 움직이며 받아치면 벽돌을 뚫는 힘을 부여합니다.',
    levels: [
      '공 속도 +10%, 막대를 움직이며 공을 받아치면 1.0초간 벽돌 관통이 발동합니다.',
      '공 속도 +18% & 파괴력 +1, 이동 반사 시 1.5초간 벽돌 관통이 발동합니다.',
      '공 속도 +25% & 파괴력 +1, 이동 반사 시 2.0초간 벽돌 관통이 발동합니다.',
      '공 속도 +32% & 파괴력 +2, 이동 반사 시 2.5초간 벽돌 관통이 발동합니다.'
    ]
  },
  {
    id: 'aegis',
    name: '확장 방어막',
    iconKey: 'aegis',
    hint: '막대의 가로 길이를 넓히고 바닥 추락을 막아주는 에너지 방어선을 구축합니다.',
    levels: [
      '막대 길이 +15%, 매 스테이지 바닥 추락 방어막 1회를 전개합니다.',
      '막대 길이 +25%, 매 스테이지 방어막 1회 + 튕길 때 반사탄 1발을 발사합니다.',
      '막대 길이 +35%, 매 스테이지 방어막 2회를 전개합니다.',
      '막대 길이 +45%, 매 스테이지 방어막 2회 + 튕길 때 반사탄 2발을 발사합니다.'
    ]
  },
  {
    id: 'seeker',
    name: '유도 미사일',
    iconKey: 'seeker',
    hint: '남은 벽돌의 위치를 스스로 추적해 날아가 꽂히는 유도 탄두를 주기적으로 발사합니다.',
    levels: [
      '2.5초마다 남은 벽돌을 자동 추적하는 유도탄 1발을 발사합니다. (1 피해)',
      '2.1초마다 남은 벽돌을 자동 추적하는 유도탄 1발을 발사합니다. (2 피해)',
      '1.7초마다 남은 벽돌을 자동 추적하는 유도탄 1발을 발사합니다. (2 피해)',
      '1.4초마다 고폭 유도탄 2발을 발사해 착탄 주변에 추가 피해를 줍니다. (3 피해)'
    ]
  }
];

// 4종 초월 진화 데이터베이스
const EVOLUTIONS = [
  {
    id: 'supernova',
    name: '초신성 유성탄',
    iconKey: 'supernova',
    reqA: 'multiball',
    reqB: 'flame',
    hint: '공의 개수를 늘리는 탄환 계열과 뜨거운 불꽃의 힘을 모두 끝까지 성장시키면 융합됩니다.',
    desc: '모든 공이 거대 유성탄으로 진화해 3×3 광역 폭발(2 피해)을 일으키며, 벽돌 8개 파괴마다 유성탄이 무한 복제됩니다!'
  },
  {
    id: 'plasmaStorm',
    name: '뇌전 플라즈마 포',
    iconKey: 'plasmaStorm',
    reqA: 'lightning',
    reqB: 'turret',
    hint: '하늘에서 떨어지는 전격의 힘과 막대의 자동 레이저 포탑이 최고 단계에 도달하면 결합합니다.',
    desc: '0.57초마다 막대 양끝에서 벽돌을 끝까지 뚫는 관통 플라즈마 2발을 난사하며, 적중마다 연쇄 뇌전(4대상, 3 피해)이 터집니다!'
  },
  {
    id: 'dimensionCrush',
    name: '차원 붕괴 파동',
    iconKey: 'dimensionCrush',
    reqA: 'shockwave',
    reqB: 'overdrive',
    hint: '반사 순간 터지는 충격 에너지와 한계를 넘는 가속 추진력을 모두 마스터하면 각성합니다.',
    desc: '공이 상시 벽돌을 뚫고 지나가는 차원 관통 상태가 되며, 막대 반사 시 화면 전체 폭을 휩쓰는 붕괴 파동을 발사합니다!'
  },
  {
    id: 'aegisBarrage',
    name: '이지스 미사일 포대',
    iconKey: 'aegisBarrage',
    reqA: 'aegis',
    reqB: 'seeker',
    hint: '견고한 방어막 확장 기술과 목표를 끝까지 쫓는 유도 탄두 기술을 최고 레벨로 끌어올리면 완성됩니다.',
    desc: '매 스테이지 방어막 3회 + 방어막 발동 시 유도탄 6발 일제 사격, 평소에도 0.87초마다 고폭 유도탄 2발을 연사합니다!'
  }
];

// 상점 영구 특전 데이터
const PERM_UPGRADES = [
  {
    id: 'permCombo',
    iconKey: 'lightning',
    name: '콤보 수익 증폭',
    desc: '5콤보마다 받는 보너스 골드가 영구적으로 +50%씩 증가합니다.',
    costs: [4800, 8200, 12500]
  },
  {
    id: 'permGreed',
    iconKey: 'coin',
    name: '골드 채굴기',
    desc: '모든 획득 골드가 영구적으로 +10%씩 증가합니다.',
    costs: [5200, 8800, 13500]
  },
  {
    id: 'permWidth',
    iconKey: 'paddleWide',
    name: '미세 프레임 보정',
    desc: '기본 막대 길이가 영구적으로 +6%씩 넓어집니다. (최대 Lv.2)',
    costs: [5500, 9500]
  },
  {
    id: 'permReroll',
    iconKey: 'rerollDice',
    name: '증강 리롤 해금',
    desc: '매 판 시작 시 무료 증강 새로고침(리롤) 횟수가 영구 +1회 증가합니다.',
    costs: [6000, 9800, 14500]
  },
  {
    id: 'permFourthCard',
    iconKey: 'crown',
    name: '운명의 4번째 카드',
    desc: '스테이지 클리어 시 증강 선택지가 3장에서 4장으로 영구 확장됩니다.',
    costs: [16500]
  }
];

// 소모품 데이터
const CONSUMABLES = [
  {
    id: 'rerollTicket',
    iconKey: 'rerollDice',
    name: '증강 리롤 티켓',
    desc: '무료 리롤을 모두 썼을 때 증강 선택 화면에서 1장 소모해 카드를 재추첨합니다.',
    cost: 1200,
    maxHold: 10,
    type: 'stack'
  },
  {
    id: 'feverBooster',
    iconKey: 'feverGem',
    name: '골드 피버 부스터',
    desc: '이번 판(타이틀 구매 시 다음 판) 동안 모든 획득 골드가 +40% 증가합니다. (1판 지속)',
    cost: 2200,
    type: 'booster'
  },
  {
    id: 'steelDrill',
    iconKey: 'drillBit',
    name: '강철 분쇄 드릴',
    desc: '이번 판(타이틀 구매 시 다음 판) 동안 강철 벽돌에 체력(4)이 생겨 파괴 가능하며, 파괴 시 +150 G를 얻습니다.',
    cost: 3500,
    type: 'booster'
  },
  {
    id: 'reviveCore',
    iconKey: 'reviveHeart',
    name: '긴급 부활 코어',
    desc: '게임 오버 화면에서 1개 소모해 현재 스테이지에서 즉시 부활하고 임시 방어막 1회를 얻습니다.',
    cost: 4200,
    maxHold: 5,
    type: 'stack'
  }
];

const savedConsumables = safeGetJSON('bb_consumables_v1', {});
let consumables = {
  rerollTicket: savedConsumables.rerollTicket || 0,
  reviveCore: savedConsumables.reviveCore || 0,
  queuedFever: !!savedConsumables.queuedFever,
  queuedDrill: !!savedConsumables.queuedDrill
};

let activeFever = false;
let activeDrill = false;
let freeRerollsLeft = 0;

function saveConsumables() {
  safeSetStorage('bb_consumables_v1', JSON.stringify(consumables));
}

const SKINS = [
  {
    id: 'default',
    name: '네온 사이버 (기본)',
    desc: '민트 패들과 네온 핑크 공의 기본 테마입니다.',
    cost: 0,
    paddleColor: '#00ffcc',
    ballColor: '#ff007f',
    trailRgb: '255, 0, 127',
    swatch: 'linear-gradient(135deg, #00ffcc, #ff007f)'
  },
  {
    id: 'solar',
    name: '솔라 골드',
    desc: '황금빛 패들과 태양열 코어 공으로 변경됩니다.',
    cost: 4500,
    paddleColor: '#ffcc00',
    ballColor: '#fb923c',
    trailRgb: '255, 204, 0',
    swatch: 'linear-gradient(135deg, #ffcc00, #fb923c)'
  },
  {
    id: 'cyberPurple',
    name: '사이버 퍼플',
    desc: '네온 바이올렛 패들과 전격 블루 공으로 변경됩니다.',
    cost: 5000,
    paddleColor: '#c084fc',
    ballColor: '#38bdf8',
    trailRgb: '192, 132, 252',
    swatch: 'linear-gradient(135deg, #c084fc, #38bdf8)'
  },
  {
    id: 'crimson',
    name: '크림슨 블러드',
    desc: '진홍색 레이저 패들과 루비 코어 공으로 변경됩니다.',
    cost: 5500,
    paddleColor: '#ff3b5c',
    ballColor: '#f43f5e',
    trailRgb: '255, 59, 92',
    swatch: 'linear-gradient(135deg, #ff3b5c, #fb7185)'
  },
  {
    id: 'rainbow',
    name: '프리즘 레인보우',
    desc: '패들과 공이 실시간으로 무지개 네온빛으로 빛납니다.',
    cost: 6500,
    paddleColor: 'rainbow',
    ballColor: 'rainbow',
    trailRgb: 'rainbow',
    swatch: 'linear-gradient(135deg, #ff3b5c, #ffcc00, #00ffcc, #c084fc)'
  }
];

const EFFECTS = [
  {
    id: 'default',
    name: '기본 스파크 (기본)',
    desc: '깔끔한 기본 타격 파편 효과입니다.',
    cost: 0,
    iconKey: 'sparkle'
  },
  {
    id: 'starlight',
    name: '별빛 트레일',
    desc: '공이 날아갈 때마다 반짝이는 별빛 잔상 입자가 흩날립니다.',
    cost: 4500,
    iconKey: 'star'
  },
  {
    id: 'neonRing',
    name: '네온 링 파동',
    desc: '벽돌을 파괴할 때마다 화려한 네온 파동 링이 퍼져나갑니다.',
    cost: 5000,
    iconKey: 'fxRing'
  },
  {
    id: 'pixelBurst',
    name: '사이버 픽셀 버스트',
    desc: '벽돌 파괴 시 굵고 화려한 다색 픽셀 파편이 대량 폭발합니다.',
    cost: 5500,
    iconKey: 'fxPixel'
  }
];

let permUpgrades = safeGetJSON('bb_perm_upgrades_v1', {});
let ownedSkins = safeGetJSON('bb_owned_skins_v1', { default: true });
let ownedEffects = safeGetJSON('bb_owned_effects_v1', { default: true });
ownedSkins.default = true;
ownedEffects.default = true;

let equippedSkin = safeGetStorage('bb_equipped_skin_v1', 'default');
if (!ownedSkins[equippedSkin]) equippedSkin = 'default';
let equippedEffect = safeGetStorage('bb_equipped_effect_v1', 'default');
if (!ownedEffects[equippedEffect]) equippedEffect = 'default';

function savePermShopData() {
  safeSetStorage('bb_perm_upgrades_v1', JSON.stringify(permUpgrades));
  safeSetStorage('bb_owned_skins_v1', JSON.stringify(ownedSkins));
  safeSetStorage('bb_owned_effects_v1', JSON.stringify(ownedEffects));
  safeSetStorage('bb_equipped_skin_v1', equippedSkin);
  safeSetStorage('bb_equipped_effect_v1', equippedEffect);
}

function getPermMaxLv(id) {
  const def = PERM_UPGRADES.find((u) => u.id === id);
  return def ? def.costs.length : 1;
}

function getPermLv(id) {
  const maxLv = getPermMaxLv(id);
  const raw = Math.max(0, parseInt(permUpgrades[id] || 0, 10) || 0);
  const clamped = Math.min(raw, maxLv);
  if (raw !== clamped) {
    permUpgrades[id] = clamped;
    safeSetStorage('bb_perm_upgrades_v1', JSON.stringify(permUpgrades));
  }
  return clamped;
}

function getPermGoldMult() {
  return 1 + getPermLv('permGreed') * 0.10 + (activeFever ? 0.40 : 0);
}

function getPermWidthMult() {
  return 1 + getPermLv('permWidth') * 0.06;
}

function getEquippedSkinObj() {
  return SKINS.find((s) => s.id === equippedSkin) || SKINS[0];
}

function recalcPaddleWidth() {
  const aegisLv = getSkillLv('aegis');
  const aegisMult = [1.0, 1.15, 1.25, 1.35, 1.45][aegisLv];
  const center = paddle.x + paddle.width / 2;
  paddle.width = Math.round(basePaddleWidth * aegisMult * getPermWidthMult());
  paddle.x = center - paddle.width / 2;
  clampPaddle();
}

// 수집형 도감 해금 상태
const rawCodexSkills = safeGetJSON('bb_codex_skills', {});
let codexUnlockedSkills = {};
for (const k of Object.keys(rawCodexSkills)) {
  const val = rawCodexSkills[k];
  codexUnlockedSkills[k] = typeof val === 'number' ? val : (val ? 1 : 0);
}
let codexUnlockedEvos = safeGetJSON('bb_codex_evos', {});
let hasNewCodexEntry = false;

function saveCodexProgress() {
  safeSetStorage('bb_codex_skills', JSON.stringify(codexUnlockedSkills));
  safeSetStorage('bb_codex_evos', JSON.stringify(codexUnlockedEvos));
}

function getCodexStats() {
  const unlockedSkillLevels = SKILLS.reduce((sum, s) => sum + (codexUnlockedSkills[s.id] || 0), 0);
  const maxedSkillsCount = SKILLS.filter((s) => (codexUnlockedSkills[s.id] || 0) >= MAX_SKILL_LV).length;
  const unlockedEvosCount = EVOLUTIONS.filter((e) => !!codexUnlockedEvos[e.id]).length;
  return {
    unlockedSkillLevels,
    maxedSkillsCount,
    unlockedEvosCount,
    totalUnlocked: unlockedSkillLevels + unlockedEvosCount,
    totalCapacity: SKILLS.length * MAX_SKILL_LV + EVOLUTIONS.length
  };
}

function unlockSkillLevelInCodex(skillId, newLv) {
  const prevLv = codexUnlockedSkills[skillId] || 0;
  if (newLv > prevLv) {
    codexUnlockedSkills[skillId] = newLv;
    saveCodexProgress();
    hasNewCodexEntry = true;
    updateCodexButtonUI();
  }
}

function unlockEvoInCodex(evoId) {
  if (!codexUnlockedEvos[evoId]) {
    codexUnlockedEvos[evoId] = true;
    saveCodexProgress();
    hasNewCodexEntry = true;
    updateCodexButtonUI();
  }
}

function updateCodexButtonUI() {
  const menuBtn = document.getElementById('menu-open-codex');
  const pauseCodexBtn = document.getElementById('pause-open-codex');
  const pauseTopBtn = document.getElementById('open-pause');
  if (hasNewCodexEntry) {
    if (menuBtn) menuBtn.classList.add('has-new');
    if (pauseCodexBtn) pauseCodexBtn.classList.add('has-new');
    if (pauseTopBtn) pauseTopBtn.classList.add('has-new');
  } else {
    if (menuBtn) menuBtn.classList.remove('has-new');
    if (pauseCodexBtn) pauseCodexBtn.classList.remove('has-new');
    if (pauseTopBtn) pauseTopBtn.classList.remove('has-new');
  }
}

// 도전과제 데이터 (12종)
const ACHIEVEMENTS = [
  {
    id: 'firstClear',
    iconKey: 'sprout',
    title: '첫 걸음',
    desc: '첫 번째 스테이지를 클리어하세요.',
    target: 1,
    getValue: () => achStats.stagesCleared
  },
  {
    id: 'stage5',
    iconKey: 'sword',
    title: '중급 돌파',
    desc: '5 스테이지에 도달하세요.',
    target: 5,
    getValue: () => achStats.maxStage
  },
  {
    id: 'stage10',
    iconKey: 'flame',
    title: '벽돌 분쇄기',
    desc: '10 스테이지에 도달하세요.',
    target: 10,
    getValue: () => achStats.maxStage
  },
  {
    id: 'coin500',
    iconKey: 'coin',
    title: '황금 수집가',
    desc: '한 판에서 누적 12,000 골드 이상 획득하세요.',
    target: 12000,
    getValue: () => achStats.maxCoins
  },
  {
    id: 'multiStorm',
    iconKey: 'multiball',
    title: '탄막 지배자',
    desc: '화면 안에 공을 동시에 10개 이상 띄우세요.',
    target: 10,
    getValue: () => achStats.maxBalls
  },
  {
    id: 'firstMaxSkill',
    iconKey: 'star',
    title: '극한의 경지',
    desc: '공격 스킬 1종을 Lv.4(MAX)까지 성장시키세요.',
    target: 1,
    getValue: () => getCodexStats().maxedSkillsCount
  },
  {
    id: 'maxSkill4',
    iconKey: 'starCluster',
    title: '무기 전문가',
    desc: '공격 스킬 4종 이상을 Lv.4(MAX)로 도감에 등록하세요.',
    target: 4,
    getValue: () => getCodexStats().maxedSkillsCount
  },
  {
    id: 'firstEvo',
    iconKey: 'crown',
    title: '초월의 시작',
    desc: '첫 번째 초월 진화(EVO)를 달성하세요.',
    target: 1,
    getValue: () => getCodexStats().unlockedEvosCount
  },
  {
    id: 'evoAll',
    iconKey: 'dimensionCrush',
    title: '진화 마스터',
    desc: '초월 진화 4종을 모두 도감에 등록하세요.',
    target: 4,
    getValue: () => getCodexStats().unlockedEvosCount
  },
  {
    id: 'codex8',
    iconKey: 'codex',
    title: '도감 입문자',
    desc: '스킬·진화 도감 8칸을 해금하세요.',
    target: 8,
    getValue: () => getCodexStats().totalUnlocked
  },
  {
    id: 'codex20',
    iconKey: 'codex',
    title: '숙련된 기록관',
    desc: '스킬·진화 도감 20칸을 해금하세요.',
    target: 20,
    getValue: () => getCodexStats().totalUnlocked
  },
  {
    id: 'codex36',
    iconKey: 'trophy',
    title: '완벽한 수집가',
    desc: '스킬·진화 도감 36칸을 모두 해금하세요.',
    target: 36,
    getValue: () => getCodexStats().totalUnlocked
  }
];

let unlockedAchievements = safeGetJSON('bb_achievements', {});
const savedAchStats = safeGetJSON('bb_ach_stats', {});
let achStats = {
  stagesCleared: savedAchStats.stagesCleared || 0,
  maxStage: savedAchStats.maxStage || 1,
  maxCoins: savedAchStats.maxCoins || 0,
  maxBalls: savedAchStats.maxBalls || 1
};
let hasNewAchievement = false;

function saveAchievementData() {
  safeSetStorage('bb_achievements', JSON.stringify(unlockedAchievements));
  safeSetStorage('bb_ach_stats', JSON.stringify(achStats));
}

function updateAchievementButtonUI() {
  const menuBtn = document.getElementById('menu-open-ach');
  if (hasNewAchievement) {
    if (menuBtn) menuBtn.classList.add('has-new');
  } else {
    if (menuBtn) menuBtn.classList.remove('has-new');
  }
}

function updateTitleScreenStats() {
  const cStats = getCodexStats();
  document.getElementById('title-gold').textContent = `${gold.toLocaleString()} G`;
  document.getElementById('title-max-stage').textContent = `STAGE ${achStats.maxStage}`;
  document.getElementById('title-codex-rate').textContent = `${cStats.totalUnlocked} / ${cStats.totalCapacity}`;
}

// 토스트 알림 큐
const toastEl = document.getElementById('ach-toast');
const toastIconEl = document.getElementById('ach-toast-icon');
const toastLabelEl = document.getElementById('ach-toast-label');
const toastTitleEl = document.getElementById('ach-toast-title');
let toastQueue = [];
let isShowingToast = false;

function enqueueToast(iconKey, label, title) {
  toastQueue.push({ iconKey, label, title });
  if (!isShowingToast) {
    processNextToast();
  }
}

function processNextToast() {
  if (toastQueue.length === 0) {
    isShowingToast = false;
    return;
  }
  isShowingToast = true;
  const item = toastQueue.shift();
  toastIconEl.innerHTML = iconHtml(item.iconKey);
  toastLabelEl.textContent = item.label;
  toastTitleEl.textContent = item.title;
  toastEl.classList.add('show');

  setTimeout(() => {
    toastEl.classList.remove('show');
    setTimeout(() => {
      processNextToast();
    }, 300);
  }, 2400);
}

function checkAchievements(silent = false) {
  let newlyUnlocked = false;

  for (const ach of ACHIEVEMENTS) {
    if (unlockedAchievements[ach.id]) continue;
    const val = ach.getValue();
    if (val >= ach.target) {
      unlockedAchievements[ach.id] = true;
      newlyUnlocked = true;
      if (!silent) {
        hasNewAchievement = true;
        enqueueToast(ach.iconKey, '도전과제 달성!', ach.title);
      }
    }
  }

  if (newlyUnlocked) {
    saveAchievementData();
    updateAchievementButtonUI();
    updateTitleScreenStats();
    if (isAchievementOpen) {
      renderAchievementList();
    }
  }
}

// 현재 판(Run)의 스킬/진화 상태
let skillLevels = {};
let evoOwned = {};

function getSkillLv(id) {
  return skillLevels[id] || 0;
}
function hasEvo(id) {
  return !!evoOwned[id];
}

function renderStars(lv) {
  return '★'.repeat(lv) + '☆'.repeat(MAX_SKILL_LV - lv);
}

// 게임 오버 화면 빌드 요약 렌더링
function renderRunBuildSummary() {
  const summaryEl = document.getElementById('run-build-summary');
  if (!summaryEl) return;

  const evoChips = EVOLUTIONS.filter((e) => hasEvo(e.id)).map(
    (e) => `<span class="build-chip evo">${iconHtml(e.iconKey)} ${e.name} EVO</span>`
  );

  const skillChips = SKILLS.filter((s) => getSkillLv(s.id) > 0).map((s) => {
    const lv = getSkillLv(s.id);
    const maxedClass = lv >= MAX_SKILL_LV ? ' maxed' : '';
    return `<span class="build-chip${maxedClass}">${iconHtml(s.iconKey)} ${s.name} Lv.${lv}</span>`;
  });

  if (evoChips.length === 0 && skillChips.length === 0) {
    summaryEl.innerHTML = `
      <div class="build-summary-title">이번 판 빌드 요약</div>
      <div class="build-summary-chips">
        <span class="build-chip empty">획득한 증강 없음</span>
      </div>
    `;
    return;
  }

  summaryEl.innerHTML = `
    <div class="build-summary-title">이번 판 빌드 요약</div>
    <div class="build-summary-chips">${[...evoChips, ...skillChips].join('')}</div>
  `;
}

// 보유 스킬 창 툴팁 상태 변수
const skillTooltipEl = document.getElementById('skill-tooltip');
let pinnedTipKey = null;
let hoveredTipKey = null;
let lastTouchTime = 0;

function hideTooltip() {
  pinnedTipKey = null;
  hoveredTipKey = null;
  skillTooltipEl.classList.remove('show', 'evo-tip');
  document.querySelectorAll('#skill-slots .slot-chip').forEach((chip) => {
    chip.classList.remove('active-tip');
  });
}

// 사용자 설정
const SCREEN_SIZE_MAP = {
  small: '360px',
  medium: '480px',
  large: '540px'
};

let userSettings = {
  screenSize: safeGetStorage('bb_screen_size_v2', 'medium'),
  showLoadoutBar: safeGetStorage('bb_show_loadout', 'false') === 'true'
};

function applyScreenSizeSetting(sizeKey) {
  if (!SCREEN_SIZE_MAP[sizeKey]) sizeKey = 'medium';
  userSettings.screenSize = sizeKey;
  safeSetStorage('bb_screen_size_v2', sizeKey);
  document.documentElement.style.setProperty('--game-w', SCREEN_SIZE_MAP[sizeKey]);
  document.body.dataset.screenSize = sizeKey;

  document.querySelectorAll('#screen-size-group .size-opt-btn').forEach((btn) => {
    if (btn.dataset.size === sizeKey) btn.classList.add('active');
    else btn.classList.remove('active');
  });
}

const loadoutBarEl = document.getElementById('loadout-bar');
const toggleLoadoutBtn = document.getElementById('toggle-loadout-setting');

function applyLoadoutBarSetting() {
  if (userSettings.showLoadoutBar) {
    loadoutBarEl.classList.remove('hidden');
    toggleLoadoutBtn.textContent = '켜짐';
    toggleLoadoutBtn.classList.remove('off');
  } else {
    loadoutBarEl.classList.add('hidden');
    hideTooltip();
    toggleLoadoutBtn.textContent = '꺼짐';
    toggleLoadoutBtn.classList.add('off');
  }
}

document.querySelectorAll('#screen-size-group .size-opt-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyScreenSizeSetting(btn.dataset.size);
    SFX.buy();
  });
});

toggleLoadoutBtn.addEventListener('click', () => {
  userSettings.showLoadoutBar = !userSettings.showLoadoutBar;
  safeSetStorage('bb_show_loadout', String(userSettings.showLoadoutBar));
  applyLoadoutBarSetting();
  SFX.buy();
});

applyScreenSizeSetting(userSettings.screenSize);
applyLoadoutBarSetting();

// 키 커스텀 시스템 (ESC 키 포함)
const DEFAULT_KEYBINDS = {
  moveLeft: 'ArrowLeft',
  moveRight: 'ArrowRight',
  pause: 'Escape',
  restart: 'KeyR',
  openShop: 'KeyB',
  openCodex: 'KeyC'
};

const KEYBIND_ACTIONS = [
  { id: 'moveLeft', label: '왼쪽 이동' },
  { id: 'moveRight', label: '오른쪽 이동' },
  { id: 'pause', label: '일시정지 / 창 닫기' },
  { id: 'restart', label: '빠른 재시작' },
  { id: 'openShop', label: '상점 열기 / 닫기' },
  { id: 'openCodex', label: '도감 열기 / 닫기' }
];

const savedKeybinds = safeGetJSON('bb_keybinds', {});
let keybinds = { ...DEFAULT_KEYBINDS, ...savedKeybinds };
let listeningActionId = null;

function saveKeybinds() {
  safeSetStorage('bb_keybinds', JSON.stringify(keybinds));
}

function getNormalizedKeyCode(e) {
  if (e.code) return e.code;
  const k = e.key;
  if (!k) return '';
  if (
    k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown' ||
    k === 'Escape' || k === 'Enter' || k === 'Tab' || k === 'Backspace'
  ) {
    return k;
  }
  if (k === ' ') return 'Space';
  if (/^[a-zA-Z]$/.test(k)) return 'Key' + k.toUpperCase();
  if (/^[0-9]$/.test(k)) return 'Digit' + k;
  return k;
}

function formatKeyCode(code) {
  if (!code) return '미지정';
  const specialMap = {
    Escape: 'ESC',
    ArrowLeft: '←',
    ArrowRight: '→',
    ArrowUp: '↑',
    ArrowDown: '↓',
    Space: 'Space',
    ShiftLeft: 'L-Shift',
    ShiftRight: 'R-Shift',
    ControlLeft: 'L-Ctrl',
    ControlRight: 'R-Ctrl',
    AltLeft: 'L-Alt',
    AltRight: 'R-Alt',
    Tab: 'Tab',
    Enter: 'Enter',
    Backspace: 'Backspace',
    Comma: ',',
    Period: '.',
    Slash: '/',
    Semicolon: ';',
    Quote: "'",
    BracketLeft: '[',
    BracketRight: ']',
    Minus: '-',
    Equal: '='
  };
  if (specialMap[code]) return specialMap[code];
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return 'Num ' + code.slice(6);
  return code;
}

function syncKeybindHintTexts() {
  const restartStr = formatKeyCode(keybinds.restart);
  const pauseStr = formatKeyCode(keybinds.pause);
  document.getElementById('restart-game-over').textContent = `다시 시작 (${restartStr})`;
  document.getElementById('open-pause').title = `일시정지 (${pauseStr})`;
}

const keybindScreen = document.getElementById('keybind-screen');
const keybindListEl = document.getElementById('keybind-list');

function renderKeybindList() {
  keybindListEl.innerHTML = '';

  const codeCounts = {};
  for (const act of KEYBIND_ACTIONS) {
    const c = keybinds[act.id];
    if (c) codeCounts[c] = (codeCounts[c] || 0) + 1;
  }

  for (const act of KEYBIND_ACTIONS) {
    const boundCode = keybinds[act.id];
    const isListening = listeningActionId === act.id;
    const isConflict = !isListening && boundCode && codeCounts[boundCode] > 1;

    const row = document.createElement('div');
    row.className = 'keybind-row';

    let btnClass = 'key-bind-btn';
    let btnLabel = formatKeyCode(boundCode);
    if (isListening) {
      btnClass += ' listening';
      btnLabel = '> 키 입력 <';
    } else if (isConflict) {
      btnClass += ' conflict';
    }

    row.innerHTML = `
      <div class="keybind-action-info">
        <span class="keybind-action-name">${act.label}</span>
        ${isConflict ? '<span class="keybind-conflict-msg">다른 동작과 키가 중복됩니다!</span>' : ''}
      </div>
      <button type="button" class="${btnClass}">${btnLabel}</button>
    `;

    const bindBtn = row.querySelector('button');
    bindBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      listeningActionId = isListening ? null : act.id;
      renderKeybindList();
    });

    keybindListEl.appendChild(row);
  }
}

document.getElementById('open-keybinds-btn').addEventListener('click', () => {
  closeAllSubModals();
  isKeybindOpen = true;
  listeningActionId = null;
  renderKeybindList();
  keybindScreen.classList.add('show');
});

document.getElementById('close-keybinds').addEventListener('click', () => {
  listeningActionId = null;
  isKeybindOpen = false;
  keybindScreen.classList.remove('show');
  isSettingsOpen = true;
  settingsScreen.classList.add('show');
});

document.getElementById('reset-keybinds-btn').addEventListener('click', () => {
  keybinds = { ...DEFAULT_KEYBINDS };
  listeningActionId = null;
  saveKeybinds();
  syncKeybindHintTexts();
  renderKeybindList();
  SFX.buy();
});

syncKeybindHintTexts();

// 스킬 설명 툴팁 렌더링 함수
function renderTooltipContent(key) {
  if (!key || !userSettings.showLoadoutBar) {
    skillTooltipEl.classList.remove('show', 'evo-tip');
    return;
  }

  const [type, id] = key.split(':');
  if (type === 'evo') {
    if (!hasEvo(id)) {
      hideTooltip();
      return;
    }
    const evo = EVOLUTIONS.find((e) => e.id === id);
    if (!evo) return;
    skillTooltipEl.classList.add('evo-tip');
    skillTooltipEl.innerHTML = `
      <div class="tip-head">
        <span class="tip-title">${iconHtml(evo.iconKey)} ${evo.name}</span>
        <span class="tip-badge">${iconHtml('crown')} 초월 진화</span>
      </div>
      <div class="tip-desc">${evo.desc}</div>
    `;
    skillTooltipEl.classList.add('show');
  } else if (type === 'skill') {
    const lv = getSkillLv(id);
    if (lv <= 0) {
      hideTooltip();
      return;
    }
    const s = SKILLS.find((item) => item.id === id);
    if (!s) return;
    skillTooltipEl.classList.remove('evo-tip');
    skillTooltipEl.innerHTML = `
      <div class="tip-head">
        <span class="tip-title">${iconHtml(s.iconKey)} ${s.name}</span>
        <span class="tip-badge">Lv.${lv} (${renderStars(lv)})</span>
      </div>
      <div class="tip-desc">${s.levels[lv - 1]}</div>
    `;
    skillTooltipEl.classList.add('show');
  }
}

function syncTooltipDisplay() {
  if (!userSettings.showLoadoutBar) {
    hideTooltip();
    return;
  }
  const activeKey = pinnedTipKey || hoveredTipKey;
  renderTooltipContent(activeKey);

  document.querySelectorAll('#skill-slots .slot-chip').forEach((chip) => {
    if (chip.dataset.tipKey === activeKey) {
      chip.classList.add('active-tip');
    } else {
      chip.classList.remove('active-tip');
    }
  });
}

document.addEventListener('touchstart', (e) => {
  ensureAudioCtx();
  lastTouchTime = performance.now();
  if (pinnedTipKey && !e.target.closest('.slot-chip') && !e.target.closest('.skill-tooltip')) {
    hideTooltip();
  }
  if (!e.target.closest('.l-card-visual')) {
    hideShopHoverTooltip();
  }
}, { passive: true });

document.addEventListener('mousedown', () => {
  ensureAudioCtx();
}, { passive: true });

document.addEventListener('click', (e) => {
  const clickedBtn = e.target.closest('button');
  if (clickedBtn) {
    clickedBtn.blur();
  }
  if (pinnedTipKey && !e.target.closest('.slot-chip') && !e.target.closest('.skill-tooltip')) {
    hideTooltip();
  }
});

function attachChipTooltipEvents(chip, key) {
  chip.dataset.tipKey = key;

  chip.addEventListener('mouseenter', () => {
    if (!userSettings.showLoadoutBar) return;
    if (performance.now() - lastTouchTime < 500) return;
    hoveredTipKey = key;
    syncTooltipDisplay();
  });

  chip.addEventListener('mouseleave', () => {
    if (performance.now() - lastTouchTime < 500) return;
    if (hoveredTipKey === key) {
      hoveredTipKey = null;
    }
    syncTooltipDisplay();
  });

  chip.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!userSettings.showLoadoutBar) return;
    if (pinnedTipKey === key) {
      pinnedTipKey = null;
      hoveredTipKey = null;
    } else {
      pinnedTipKey = key;
    }
    syncTooltipDisplay();
  });
}

function updateLoadoutUI() {
  const container = document.getElementById('skill-slots');
  container.innerHTML = '';
  let count = 0;

  for (const evo of EVOLUTIONS) {
    if (hasEvo(evo.id)) {
      count++;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'slot-chip evo';
      chip.innerHTML = `${iconHtml(evo.iconKey)} ${evo.name} <span class="stars">EVO</span>`;
      attachChipTooltipEvents(chip, `evo:${evo.id}`);
      container.appendChild(chip);
    }
  }

  for (const s of SKILLS) {
    const lv = getSkillLv(s.id);
    if (lv > 0) {
      const mergedEvo = EVOLUTIONS.find((e) => hasEvo(e.id) && (e.reqA === s.id || e.reqB === s.id));
      if (mergedEvo) continue;

      count++;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `slot-chip ${lv >= MAX_SKILL_LV ? 'maxed' : ''}`;
      chip.innerHTML = `${iconHtml(s.iconKey)} ${s.name} <span class="stars">${renderStars(lv)}</span>`;
      attachChipTooltipEvents(chip, `skill:${s.id}`);
      container.appendChild(chip);
    }
  }

  if (count === 0) {
    container.innerHTML = `<span class="slot-empty">${gameState === 'title' ? '게임 시작 후 스테이지 클리어 시 획득' : '스테이지 클리어 시 획득'}</span>`;
    hideTooltip();
  } else {
    syncTooltipDisplay();
  }
}

// 2초 카운트다운 제어
const countdownScreenEl = document.getElementById('countdown-screen');
const countdownNumEl = document.getElementById('countdown-num');

function clearCountdownTimers() {
  if (countdownTimerId) {
    clearTimeout(countdownTimerId);
    countdownTimerId = null;
  }
  if (countdownIntervalId) {
    clearInterval(countdownIntervalId);
    countdownIntervalId = null;
  }
  isCountingDown = false;
  countdownScreenEl.classList.remove('show');
}

function startResumeCountdown() {
  if (gameState !== 'playing' || isCountingDown) return;
  clearCountdownTimers();
  isPaused = false;
  pauseScreen.classList.remove('show');
  isCountingDown = true;

  let remaining = 2;
  countdownNumEl.textContent = String(remaining);
  countdownScreenEl.classList.add('show');
  SFX.countdownTick(false);

  countdownIntervalId = setInterval(() => {
    remaining--;
    if (remaining > 0) {
      countdownNumEl.textContent = String(remaining);
      SFX.countdownTick(false);
    } else {
      clearInterval(countdownIntervalId);
      countdownIntervalId = null;
      countdownScreenEl.classList.remove('show');
      isCountingDown = false;
      SFX.countdownTick(true);
      lastTime = performance.now();
      gameLoop(lastTime);
    }
  }, 1000);
}

// 일시정지 화면 및 모달 제어
const pauseScreen = document.getElementById('pause-screen');

function closeAllSubModals() {
  isCodexOpen = false;
  codexScreen.classList.remove('show');
  isAchievementOpen = false;
  achievementScreen.classList.remove('show');
  isShopOpen = false;
  shopScreen.classList.remove('show');
  hideShopHoverTooltip();
  isInventoryOpen = false;
  inventoryScreen.classList.remove('show');
  isSettingsOpen = false;
  settingsScreen.classList.remove('show');
  isKeybindOpen = false;
  listeningActionId = null;
  keybindScreen.classList.remove('show');
  pauseScreen.classList.remove('show');
}

function resumeAfterModalClose() {
  if (isPaused && gameState === 'playing') {
    document.getElementById('pause-stage-info').textContent = `STAGE ${stage} · 보유 골드 ${gold.toLocaleString()} G`;
    pauseScreen.classList.add('show');
    return;
  }
  if (gameState === 'title') {
    updateTitleScreenStats();
    lastTime = performance.now();
    titleLoop(lastTime);
  } else if (gameState === 'playing') {
    lastTime = performance.now();
    gameLoop(lastTime);
  }
}

function openPauseOverlay() {
  if (gameState !== 'playing' || isCountingDown) return;
  closeAllSubModals();
  isPaused = true;
  hideTooltip();

  heldKeys.left = false;
  heldKeys.right = false;
  activeDir = null;

  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }
  document.getElementById('pause-stage-info').textContent = `STAGE ${stage} · 보유 골드 ${gold.toLocaleString()} G`;
  pauseScreen.classList.add('show');
}

function closePauseOverlay() {
  if (gameState !== 'playing') return;
  pauseScreen.classList.remove('show');
  startResumeCountdown();
}

document.getElementById('open-pause').addEventListener('click', () => {
  if (isCountingDown) return;
  if (isPaused) {
    closePauseOverlay();
  } else {
    openPauseOverlay();
  }
});

document.getElementById('resume-game-btn').addEventListener('click', () => {
  closePauseOverlay();
});

document.getElementById('pause-open-shop').addEventListener('click', () => {
  openShopOverlay();
});

document.getElementById('pause-to-title').addEventListener('click', () => {
  showTitleScreen();
});

// 모던 런처 그리드 스타일 상점 UI & 호버 설명창
const shopScreen = document.getElementById('shop-screen');
const shopListEl = document.getElementById('shop-list');
const shopCoinBadge = document.getElementById('shop-coin-badge');
const shopCatTitleEl = document.getElementById('shop-cat-title');
const shopSearchInput = document.getElementById('shop-search-input');
const shopHoverTooltipEl = document.getElementById('shop-hover-tooltip');
const gameWrapperEl = document.getElementById('game-wrapper');

const SHOP_CAT_LABELS = {
  all: '전체 상품',
  upgrades: '영구 특전',
  consumables: '소모품',
  skins: '스킨',
  effects: '효과'
};

function hideShopHoverTooltip() {
  shopHoverTooltipEl.classList.remove('show');
}

function positionShopHoverTooltip(cardEl) {
  const wrapRect = gameWrapperEl.getBoundingClientRect();
  const cardRect = cardEl.getBoundingClientRect();

  shopHoverTooltipEl.classList.add('show');
  const tipRect = shopHoverTooltipEl.getBoundingClientRect();

  let left = (cardRect.left - wrapRect.left) + (cardRect.width / 2) - (tipRect.width / 2);
  left = Math.max(10, Math.min(wrapRect.width - tipRect.width - 10, left));

  let top = (cardRect.bottom - wrapRect.top) + 6;
  if (top + tipRect.height > wrapRect.height - 10) {
    top = Math.max(10, (cardRect.top - wrapRect.top) - tipRect.height - 6);
  }

  shopHoverTooltipEl.style.left = `${left}px`;
  shopHoverTooltipEl.style.top = `${top}px`;
}

function showShopHoverTooltip(cardEl, meta) {
  const iconOrSwatch = meta.swatch
    ? `<span class="skin-swatch" style="background:${meta.swatch}"></span>`
    : iconHtml(meta.iconKey);

  shopHoverTooltipEl.innerHTML = `
    <div class="shop-tip-head">
      <span class="shop-tip-title">${iconOrSwatch} ${meta.name}</span>
      <span class="shop-tip-tag">${meta.tag}</span>
    </div>
    <div class="shop-tip-desc">${meta.desc}</div>
  `;
  positionShopHoverTooltip(cardEl);
}

function createShopGridCard(meta) {
  const card = document.createElement('div');
  card.className = 'l-shop-card';

  const visualInner = meta.swatch
    ? `<div class="l-card-skin-orb" style="background:${meta.swatch}"></div>`
    : `<div class="l-card-icon-wrap">${iconHtml(meta.iconKey)}</div>`;

  card.innerHTML = `
    <div class="l-card-visual">
      ${meta.badge ? `<span class="l-card-badge">${meta.badge}</span>` : ''}
      ${visualInner}
      <div class="l-card-name">${meta.name}</div>
    </div>
    <button type="button" class="l-card-action ${meta.actionClass || ''}" ${meta.disabled ? 'disabled' : ''}>
      ${meta.actionHtml}
    </button>
  `;

  const visualArea = card.querySelector('.l-card-visual');
  visualArea.addEventListener('mouseenter', () => {
    showShopHoverTooltip(card, meta);
  });
  visualArea.addEventListener('mouseleave', () => {
    hideShopHoverTooltip();
  });
  visualArea.addEventListener('click', (e) => {
    e.stopPropagation();
    showShopHoverTooltip(card, meta);
  });

  const actionBtn = card.querySelector('.l-card-action');
  if (!meta.disabled && meta.onAction) {
    actionBtn.addEventListener('click', () => {
      hideShopHoverTooltip();
      meta.onAction();
    });
  }

  return card;
}

function getUpgradeCards(q) {
  const list = [];
  for (const item of PERM_UPGRADES) {
    if (q && !item.name.toLowerCase().includes(q) && !item.desc.toLowerCase().includes(q)) continue;
    const maxLv = item.costs.length;
    const lv = Math.min(getPermLv(item.id), maxLv);
    const isMaxed = lv >= maxLv;
    const cost = isMaxed ? 0 : item.costs[lv];
    const canAfford = !isMaxed && gold >= cost;

    list.push({
      iconKey: item.iconKey,
      name: item.name,
      tag: '영구 특전',
      badge: `Lv.${lv}/${maxLv}`,
      desc: item.desc,
      actionHtml: isMaxed ? 'MAX' : `${iconHtml('coin')} ${cost.toLocaleString()}`,
      actionClass: isMaxed ? 'owned-done' : '',
      disabled: !canAfford,
      onAction: () => purchasePermUpgrade(item)
    });
  }
  return list;
}

function getConsumableCards(q) {
  const list = [];
  for (const item of CONSUMABLES) {
    if (q && !item.name.toLowerCase().includes(q) && !item.desc.toLowerCase().includes(q)) continue;
    let badgeText = '';
    let actionHtml = `${iconHtml('coin')} ${item.cost.toLocaleString()}`;
    let isDisabled = gold < item.cost;
    let actionClass = '';

    if (item.type === 'stack') {
      const count = consumables[item.id] || 0;
      badgeText = `${count}/${item.maxHold}`;
      if (count >= item.maxHold) {
        actionHtml = '최대 보유';
        actionClass = 'owned-done';
        isDisabled = true;
      }
    } else if (item.id === 'feverBooster') {
      const isApplied = activeFever || consumables.queuedFever;
      badgeText = activeFever ? '적용 중' : (consumables.queuedFever ? '예약됨' : '1판');
      if (isApplied) {
        actionHtml = '적용 중 ✓';
        actionClass = 'owned-done';
        isDisabled = true;
      }
    } else if (item.id === 'steelDrill') {
      const isApplied = activeDrill || consumables.queuedDrill;
      badgeText = activeDrill ? '적용 중' : (consumables.queuedDrill ? '예약됨' : '1판');
      if (isApplied) {
        actionHtml = '적용 중 ✓';
        actionClass = 'owned-done';
        isDisabled = true;
      }
    }

    list.push({
      iconKey: item.iconKey,
      name: item.name,
      tag: '소모품',
      badge: badgeText,
      desc: item.desc,
      actionHtml,
      actionClass,
      disabled: isDisabled,
      onAction: () => purchaseConsumable(item)
    });
  }
  return list;
}

function getSkinCards(q) {
  const list = [];
  for (const skin of SKINS) {
    if (q && !skin.name.toLowerCase().includes(q) && !skin.desc.toLowerCase().includes(q)) continue;
    const isOwned = !!ownedSkins[skin.id];
    const canAfford = !isOwned && gold >= skin.cost;

    list.push({
      swatch: skin.swatch,
      name: skin.name,
      tag: '스킨',
      badge: isOwned ? '보유' : 'SKIN',
      desc: `${skin.desc} (인벤토리에서 교체 가능)`,
      actionHtml: isOwned ? '보유 중' : `${iconHtml('coin')} ${skin.cost.toLocaleString()}`,
      actionClass: isOwned ? 'owned-done' : '',
      disabled: !canAfford,
      onAction: () => buySkinInShop(skin)
    });
  }
  return list;
}

function getEffectCards(q) {
  const list = [];
  for (const fx of EFFECTS) {
    if (q && !fx.name.toLowerCase().includes(q) && !fx.desc.toLowerCase().includes(q)) continue;
    const isOwned = !!ownedEffects[fx.id];
    const canAfford = !isOwned && gold >= fx.cost;

    list.push({
      iconKey: fx.iconKey,
      name: fx.name,
      tag: '효과',
      badge: isOwned ? '보유' : 'FX',
      desc: `${fx.desc} (인벤토리에서 교체 가능)`,
      actionHtml: isOwned ? '보유 중' : `${iconHtml('coin')} ${fx.cost.toLocaleString()}`,
      actionClass: isOwned ? 'owned-done' : '',
      disabled: !canAfford,
      onAction: () => buyEffectInShop(fx)
    });
  }
  return list;
}

function appendSectionToGrid(title, cards) {
  if (cards.length === 0) return 0;
  const header = document.createElement('div');
  header.className = 'launcher-section-divider';
  header.innerHTML = `<span>${title}</span><span class="sec-count">${cards.length}종</span>`;
  shopListEl.appendChild(header);

  for (const meta of cards) {
    shopListEl.appendChild(createShopGridCard(meta));
  }
  return cards.length;
}

function renderShopList() {
  hideShopHoverTooltip();
  shopCoinBadge.innerHTML = `${iconHtml('coin')} ${gold.toLocaleString()} G`;
  shopCatTitleEl.textContent = SHOP_CAT_LABELS[currentShopCat] || '전체 상품';
  shopListEl.innerHTML = '';

  const q = shopSearchQuery.trim().toLowerCase();
  let totalRendered = 0;

  if (currentShopCat === 'all') {
    totalRendered += appendSectionToGrid('영구 특전', getUpgradeCards(q));
    totalRendered += appendSectionToGrid('소모품', getConsumableCards(q));
    totalRendered += appendSectionToGrid('스킨', getSkinCards(q));
    totalRendered += appendSectionToGrid('효과', getEffectCards(q));
  } else if (currentShopCat === 'upgrades') {
    for (const meta of getUpgradeCards(q)) {
      shopListEl.appendChild(createShopGridCard(meta));
      totalRendered++;
    }
  } else if (currentShopCat === 'consumables') {
    for (const meta of getConsumableCards(q)) {
      shopListEl.appendChild(createShopGridCard(meta));
      totalRendered++;
    }
  } else if (currentShopCat === 'skins') {
    for (const meta of getSkinCards(q)) {
      shopListEl.appendChild(createShopGridCard(meta));
      totalRendered++;
    }
  } else if (currentShopCat === 'effects') {
    for (const meta of getEffectCards(q)) {
      shopListEl.appendChild(createShopGridCard(meta));
      totalRendered++;
    }
  }

  if (totalRendered === 0) {
    shopListEl.innerHTML = `<div class="l-grid-empty">조건에 맞는 상점 상품이 없습니다.</div>`;
  }
}

function purchasePermUpgrade(item) {
  const maxLv = item.costs.length;
  const lv = getPermLv(item.id);
  if (lv >= maxLv) return;
  const cost = item.costs[lv];
  if (gold < cost) return;

  gold -= cost;
  permUpgrades[item.id] = Math.min(maxLv, lv + 1);
  saveGold();
  savePermShopData();

  if (item.id === 'permWidth') {
    recalcPaddleWidth();
  } else if (item.id === 'permReroll' && gameState !== 'title') {
    freeRerollsLeft++;
    if (gameState === 'augment') updateAugmentRerollUI();
  }

  SFX.buy();
  enqueueToast(item.iconKey, '특전 해금!', `${item.name} Lv.${permUpgrades[item.id]}`);
  updateTitleScreenStats();
  document.getElementById('aug-shop-text').textContent = `상점 열기 (보유 골드: ${gold.toLocaleString()} G)`;
  renderShopList();
}

function purchaseConsumable(item) {
  if (gold < item.cost) return;

  if (item.type === 'stack') {
    if ((consumables[item.id] || 0) >= item.maxHold) return;
    gold -= item.cost;
    consumables[item.id] = (consumables[item.id] || 0) + 1;
  } else if (item.id === 'feverBooster') {
    if (activeFever || consumables.queuedFever) return;
    gold -= item.cost;
    if (gameState === 'title') consumables.queuedFever = true;
    else activeFever = true;
  } else if (item.id === 'steelDrill') {
    if (activeDrill || consumables.queuedDrill) return;
    gold -= item.cost;
    if (gameState === 'title') {
      consumables.queuedDrill = true;
    } else {
      activeDrill = true;
      for (let c = 0; c < brickConfig.columnCount; c++) {
        for (let r = 0; r < brickConfig.rowCount; r++) {
          const b = bricks[c]?.[r];
          if (b && b.status === 1 && b.isSteel) {
            b.isSteel = false;
            b.isDrillableSteel = true;
            b.hp = 4;
            b.maxHp = 4;
          }
        }
      }
    }
  }

  saveGold();
  saveConsumables();
  SFX.buy();
  enqueueToast(item.iconKey, '소모품 구매 완료!', item.name);
  if (gameState === 'augment') updateAugmentRerollUI();
  updateTitleScreenStats();
  document.getElementById('aug-shop-text').textContent = `상점 열기 (보유 골드: ${gold.toLocaleString()} G)`;
  renderShopList();
}

function buySkinInShop(skin) {
  if (ownedSkins[skin.id] || gold < skin.cost) return;
  gold -= skin.cost;
  ownedSkins[skin.id] = true;
  saveGold();
  savePermShopData();
  SFX.levelUp(false);
  enqueueToast('paddleWide', '스킨 구매 완료!', `${skin.name} (인벤토리에서 장착)`);
  updateTitleScreenStats();
  document.getElementById('aug-shop-text').textContent = `상점 열기 (보유 골드: ${gold.toLocaleString()} G)`;
  renderShopList();
}

function buyEffectInShop(fx) {
  if (ownedEffects[fx.id] || gold < fx.cost) return;
  gold -= fx.cost;
  ownedEffects[fx.id] = true;
  saveGold();
  savePermShopData();
  SFX.levelUp(false);
  enqueueToast(fx.iconKey, '효과 구매 완료!', `${fx.name} (인벤토리에서 적용)`);
  updateTitleScreenStats();
  document.getElementById('aug-shop-text').textContent = `상점 열기 (보유 골드: ${gold.toLocaleString()} G)`;
  renderShopList();
}

function openShopOverlay() {
  clearCountdownTimers();
  closeAllSubModals();
  isShopOpen = true;
  hideTooltip();

  heldKeys.left = false;
  heldKeys.right = false;
  activeDir = null;

  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }
  shopSearchQuery = '';
  shopSearchInput.value = '';
  renderShopList();
  shopScreen.classList.add('show');
}

document.getElementById('open-shop').addEventListener('click', openShopOverlay);
document.getElementById('menu-open-shop').addEventListener('click', openShopOverlay);
document.getElementById('aug-open-shop').addEventListener('click', openShopOverlay);

document.getElementById('close-shop').addEventListener('click', () => {
  isShopOpen = false;
  hideShopHoverTooltip();
  shopScreen.classList.remove('show');
  resumeAfterModalClose();
});

document.querySelectorAll('.launcher-nav-btn').forEach((navBtn) => {
  navBtn.addEventListener('click', () => {
    document.querySelectorAll('.launcher-nav-btn').forEach((b) => b.classList.remove('active'));
    navBtn.classList.add('active');
    currentShopCat = navBtn.dataset.shopCat;
    renderShopList();
  });
});

shopSearchInput.addEventListener('input', (e) => {
  shopSearchQuery = e.target.value;
  renderShopList();
});

shopListEl.addEventListener('scroll', () => {
  hideShopHoverTooltip();
});

// 인벤토리 UI 및 장착/교체 처리
const inventoryScreen = document.getElementById('inventory-screen');
const inventoryListEl = document.getElementById('inventory-list');
const invOwnedBadge = document.getElementById('inv-owned-badge');

function renderInventoryList() {
  const skinOwnedCount = SKINS.filter((s) => !!ownedSkins[s.id]).length;
  const fxOwnedCount = EFFECTS.filter((f) => !!ownedEffects[f.id]).length;
  invOwnedBadge.textContent = `보유 ${skinOwnedCount + fxOwnedCount} / ${SKINS.length + EFFECTS.length}`;

  inventoryListEl.innerHTML = '';

  if (currentInvTab === 'skins') {
    for (const skin of SKINS) {
      const isOwned = !!ownedSkins[skin.id];
      const isEquipped = equippedSkin === skin.id;

      const row = document.createElement('div');
      row.className = `shop-item ${isEquipped ? 'equipped-item' : (isOwned ? 'owned-item' : '')}`;

      let btnClass = 'shop-buy-btn';
      let btnText = '미보유';
      let disabledAttr = 'disabled';

      if (isEquipped) {
        btnClass += ' equipped-btn';
        btnText = '장착 중 ✓';
        disabledAttr = '';
      } else if (isOwned) {
        btnClass += ' equip-btn';
        btnText = '장착하기';
        disabledAttr = '';
      }

      row.innerHTML = `
        <div class="shop-item-info">
          <div class="shop-item-title">
            <span class="skin-swatch" style="background:${skin.swatch}"></span>
            <span>${skin.name}</span>
          </div>
          <div class="shop-item-desc">${isOwned ? skin.desc : '상점에서 구매 후 사용할 수 있는 스킨입니다.'}</div>
        </div>
        <button type="button" class="${btnClass}" ${disabledAttr}>${btnText}</button>
      `;

      if (isOwned && !isEquipped) {
        row.querySelector('button').addEventListener('click', () => {
          equippedSkin = skin.id;
          savePermShopData();
          SFX.buy();
          renderInventoryList();
        });
      }
      inventoryListEl.appendChild(row);
    }
  } else {
    for (const fx of EFFECTS) {
      const isOwned = !!ownedEffects[fx.id];
      const isEquipped = equippedEffect === fx.id;

      const row = document.createElement('div');
      row.className = `shop-item ${isEquipped ? 'equipped-item' : (isOwned ? 'owned-item' : '')}`;

      let btnClass = 'shop-buy-btn';
      let btnText = '미보유';
      let disabledAttr = 'disabled';

      if (isEquipped) {
        btnClass += ' equipped-btn';
        btnText = '적용 중 ✓';
        disabledAttr = '';
      } else if (isOwned) {
        btnClass += ' equip-btn';
        btnText = '적용하기';
        disabledAttr = '';
      }

      row.innerHTML = `
        <div class="shop-item-info">
          <div class="shop-item-title">
            ${iconHtml(fx.iconKey)}
            <span>${fx.name}</span>
          </div>
          <div class="shop-item-desc">${isOwned ? fx.desc : '상점에서 구매 후 사용할 수 있는 효과입니다.'}</div>
        </div>
        <button type="button" class="${btnClass}" ${disabledAttr}>${btnText}</button>
      `;

      if (isOwned && !isEquipped) {
        row.querySelector('button').addEventListener('click', () => {
          equippedEffect = fx.id;
          savePermShopData();
          SFX.buy();
          renderInventoryList();
        });
      }
      inventoryListEl.appendChild(row);
    }
  }
}

function openInventoryOverlay() {
  clearCountdownTimers();
  closeAllSubModals();
  isInventoryOpen = true;
  hideTooltip();

  heldKeys.left = false;
  heldKeys.right = false;
  activeDir = null;

  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }
  renderInventoryList();
  inventoryScreen.classList.add('show');
}

document.getElementById('menu-open-inventory').addEventListener('click', openInventoryOverlay);
document.getElementById('pause-open-inventory').addEventListener('click', openInventoryOverlay);

document.getElementById('close-inventory').addEventListener('click', () => {
  isInventoryOpen = false;
  inventoryScreen.classList.remove('show');
  resumeAfterModalClose();
});

document.querySelectorAll('.inv-tab').forEach((tabBtn) => {
  tabBtn.addEventListener('click', () => {
    document.querySelectorAll('.inv-tab').forEach((b) => b.classList.remove('active'));
    tabBtn.classList.add('active');
    currentInvTab = tabBtn.dataset.invTab;
    renderInventoryList();
  });
});

// 수집형 도감 UI 제어
const codexScreen = document.getElementById('codex-screen');
const codexList = document.getElementById('codex-list');
const codexProgress = document.getElementById('codex-progress');

function renderCodexContent() {
  const stats = getCodexStats();
  codexProgress.textContent = `${stats.totalUnlocked} / ${stats.totalCapacity}`;

  codexList.innerHTML = '';

  if (currentCodexTab === 'skills') {
    for (const s of SKILLS) {
      const unlockedMaxLv = codexUnlockedSkills[s.id] || 0;
      const item = document.createElement('div');
      item.className = `codex-item ${unlockedMaxLv > 0 ? '' : 'locked'}`;

      if (unlockedMaxLv > 0) {
        const lvRowsHtml = s.levels.map((text, idx) => {
          const lvNum = idx + 1;
          if (lvNum <= unlockedMaxLv) {
            return `<div class="codex-lv-row"><strong>Lv.${lvNum}</strong>${text}</div>`;
          } else {
            return `<div class="codex-lv-row lv-locked"><strong>Lv.${lvNum}</strong>Lv.${lvNum} 달성 시 해금</div>`;
          }
        }).join('');

        item.innerHTML = `
          <div class="codex-item-head">
            <span class="codex-item-name">${iconHtml(s.iconKey)} ${s.name}</span>
            <span class="codex-item-badge">Lv.${unlockedMaxLv} / ${MAX_SKILL_LV} 해금</span>
          </div>
          ${lvRowsHtml}
        `;
      } else {
        item.innerHTML = `
          <div class="codex-item-head">
            <span class="codex-item-name">${iconHtml('unknown')} ???</span>
            <span class="codex-item-badge">${iconHtml('lock')} 미해금</span>
          </div>
          <div class="codex-hint-box">힌트: ${s.hint}</div>
        `;
      }
      codexList.appendChild(item);
    }
  } else {
    for (const evo of EVOLUTIONS) {
      const isUnlocked = !!codexUnlockedEvos[evo.id];
      const item = document.createElement('div');
      item.className = `codex-item evo-item ${isUnlocked ? '' : 'locked'}`;

      if (isUnlocked) {
        const sA = SKILLS.find((s) => s.id === evo.reqA);
        const sB = SKILLS.find((s) => s.id === evo.reqB);

        item.innerHTML = `
          <div class="codex-item-head">
            <span class="codex-item-name">${iconHtml(evo.iconKey)} ${evo.name}</span>
            <span class="codex-item-badge">${iconHtml('crown')} 진화 해금</span>
          </div>
          <div class="evo-recipe-box">
            <span class="recipe-part">${iconHtml(sA.iconKey)} ${sA.name} (Lv.4)</span>
            <span>+</span>
            <span class="recipe-part">${iconHtml(sB.iconKey)} ${sB.name} (Lv.4)</span>
          </div>
          <div class="evo-desc">${evo.desc}</div>
        `;
      } else {
        item.innerHTML = `
          <div class="codex-item-head">
            <span class="codex-item-name">${iconHtml('unknown')} ???</span>
            <span class="codex-item-badge">${iconHtml('lock')} 미해금</span>
          </div>
          <div class="evo-recipe-box">
            <span class="recipe-part">${iconHtml('unknown')} ??? (Lv.4)</span>
            <span>+</span>
            <span class="recipe-part">${iconHtml('unknown')} ??? (Lv.4)</span>
          </div>
          <div class="codex-hint-box">힌트: ${evo.hint}</div>
        `;
      }
      codexList.appendChild(item);
    }
  }
}

function openCodexOverlay() {
  clearCountdownTimers();
  closeAllSubModals();
  isCodexOpen = true;
  hasNewCodexEntry = false;
  updateCodexButtonUI();
  hideTooltip();

  heldKeys.left = false;
  heldKeys.right = false;
  activeDir = null;

  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }
  renderCodexContent();
  codexScreen.classList.add('show');
}

document.getElementById('menu-open-codex').addEventListener('click', openCodexOverlay);
document.getElementById('pause-open-codex').addEventListener('click', openCodexOverlay);

document.getElementById('close-codex').addEventListener('click', () => {
  isCodexOpen = false;
  codexScreen.classList.remove('show');
  resumeAfterModalClose();
});

document.querySelectorAll('.codex-tab').forEach((tabBtn) => {
  tabBtn.addEventListener('click', () => {
    document.querySelectorAll('.codex-tab').forEach((b) => b.classList.remove('active'));
    tabBtn.classList.add('active');
    currentCodexTab = tabBtn.dataset.tab;
    renderCodexContent();
  });
});

// 도전과제 UI 제어
const achievementScreen = document.getElementById('achievement-screen');
const achievementList = document.getElementById('achievement-list');
const achProgressEl = document.getElementById('ach-progress');

function renderAchievementList() {
  const unlockedCount = ACHIEVEMENTS.filter((a) => !!unlockedAchievements[a.id]).length;
  achProgressEl.textContent = `${unlockedCount} / ${ACHIEVEMENTS.length}`;

  achievementList.innerHTML = '';
  for (const ach of ACHIEVEMENTS) {
    const isDone = !!unlockedAchievements[ach.id];
    const rawVal = ach.getValue();
    const clampedVal = Math.min(rawVal, ach.target);
    const pct = Math.round((clampedVal / ach.target) * 100);

    const item = document.createElement('div');
    item.className = `codex-item ${isDone ? 'ach-unlocked' : 'locked'}`;
    item.innerHTML = `
      <div class="codex-item-head">
        <span class="codex-item-name">${iconHtml(isDone ? ach.iconKey : 'lock')} ${ach.title}</span>
        <span class="codex-item-badge">${isDone ? '달성 완료 ✓' : `${clampedVal.toLocaleString()} / ${ach.target.toLocaleString()}`}</span>
      </div>
      <div class="codex-hint-box">${ach.desc}</div>
      <div class="ach-bar-wrap">
        <div class="ach-bar-fill" style="width: ${pct}%"></div>
      </div>
    `;
    achievementList.appendChild(item);
  }
}

function openAchievementOverlay() {
  clearCountdownTimers();
  closeAllSubModals();
  isAchievementOpen = true;
  hasNewAchievement = false;
  updateAchievementButtonUI();
  hideTooltip();

  heldKeys.left = false;
  heldKeys.right = false;
  activeDir = null;

  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }
  renderAchievementList();
  achievementScreen.classList.add('show');
}

document.getElementById('menu-open-ach').addEventListener('click', openAchievementOverlay);

document.getElementById('close-achievement').addEventListener('click', () => {
  isAchievementOpen = false;
  achievementScreen.classList.remove('show');
  resumeAfterModalClose();
});

// 통합 설정 모달 제어
const settingsScreen = document.getElementById('settings-screen');
const handling = {
  speed: parseFloat(safeGetStorage('bb_speed', '11.0')) || 11.0,
  das: parseInt(safeGetStorage('bb_das', '0'), 10) || 0,
  tapStep: 16
};

const speedSlider = document.getElementById('speed-slider');
const speedVal = document.getElementById('speed-val');
const dasSlider = document.getElementById('das-slider');
const dasVal = document.getElementById('das-val');

speedSlider.value = handling.speed;
speedVal.textContent = handling.speed.toFixed(1);
dasSlider.value = handling.das;
dasVal.textContent = `${handling.das} ms`;

speedSlider.addEventListener('input', (e) => {
  handling.speed = parseFloat(e.target.value);
  speedVal.textContent = handling.speed.toFixed(1);
  safeSetStorage('bb_speed', String(handling.speed));
});
speedSlider.addEventListener('change', () => speedSlider.blur());

dasSlider.addEventListener('input', (e) => {
  handling.das = parseInt(e.target.value, 10);
  dasVal.textContent = `${handling.das} ms`;
  safeSetStorage('bb_das', String(handling.das));
});
dasSlider.addEventListener('change', () => dasSlider.blur());

function openSettingsOverlay() {
  clearCountdownTimers();
  closeAllSubModals();
  isSettingsOpen = true;
  heldKeys.left = false;
  heldKeys.right = false;
  activeDir = null;
  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }
  settingsScreen.classList.add('show');
}

document.getElementById('menu-open-settings').addEventListener('click', openSettingsOverlay);
document.getElementById('pause-open-settings').addEventListener('click', openSettingsOverlay);

document.getElementById('close-settings').addEventListener('click', () => {
  isSettingsOpen = false;
  settingsScreen.classList.remove('show');
  resumeAfterModalClose();
});

// 타이틀 화면 전환 및 게임 시작 제어
const titleScreenEl = document.getElementById('title-screen');
const topShopBtn = document.getElementById('open-shop');
const topPauseBtn = document.getElementById('open-pause');

function syncTopBarForState() {
  if (gameState === 'title') {
    topShopBtn.style.display = 'none';
    topPauseBtn.style.display = 'none';
  } else if (gameState === 'playing') {
    topShopBtn.style.display = 'inline-flex';
    topPauseBtn.style.display = 'inline-flex';
  } else {
    topShopBtn.style.display = 'inline-flex';
    topPauseBtn.style.display = 'none';
  }
}

function showTitleScreen() {
  clearCountdownTimers();
  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }
  isPaused = false;
  closeAllSubModals();
  document.getElementById('augment-screen').classList.remove('show');
  document.getElementById('game-over-screen').style.display = 'none';
  hideTooltip();

  gameState = 'title';
  syncTopBarForState();
  skillLevels = {};
  evoOwned = {};
  updateLoadoutUI();
  updateTitleScreenStats();

  titleScreenEl.classList.add('show');
  lastTime = performance.now();
  titleLoop(lastTime);
}

function titleLoop(now = performance.now()) {
  if (gameState !== 'title' || isAnyModalOpen()) return;

  const dtScale = Math.min((now - lastTime) / 16.667, 2.5);
  lastTime = now;

  ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  ctx.strokeStyle = 'rgba(0, 255, 204, 0.045)';
  ctx.lineWidth = 1;
  for (let gx = 40; gx < LOGICAL_WIDTH; gx += 40) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, LOGICAL_HEIGHT);
    ctx.stroke();
  }
  for (let gy = 40; gy < LOGICAL_HEIGHT; gy += 40) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(LOGICAL_WIDTH, gy);
    ctx.stroke();
  }

  for (const db of demoBalls) {
    db.trail.push({ x: db.x, y: db.y });
    if (db.trail.length > 8) db.trail.shift();

    db.x += db.dx * dtScale;
    db.y += db.dy * dtScale;

    if (db.x - db.r < 0) { db.x = db.r; db.dx = Math.abs(db.dx); }
    if (db.x + db.r > LOGICAL_WIDTH) { db.x = LOGICAL_WIDTH - db.r; db.dx = -Math.abs(db.dx); }
    if (db.y - db.r < 0) { db.y = db.r; db.dy = Math.abs(db.dy); }
    if (db.y + db.r > LOGICAL_HEIGHT) { db.y = LOGICAL_HEIGHT - db.r; db.dy = -Math.abs(db.dy); }

    for (let t = 0; t < db.trail.length; t++) {
      const pt = db.trail[t];
      const ratio = (t + 1) / (db.trail.length + 1);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, db.r * (0.4 + ratio * 0.5), 0, Math.PI * 2);
      ctx.fillStyle = db.color;
      ctx.globalAlpha = ratio * 0.22;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    ctx.beginPath();
    ctx.arc(db.x, db.y, db.r, 0, Math.PI * 2);
    ctx.fillStyle = db.color;
    ctx.shadowColor = db.color;
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  animId = requestAnimationFrame(titleLoop);
}

document.getElementById('start-game-btn').addEventListener('click', () => {
  titleScreenEl.classList.remove('show');
  resetFullGame();
  ensureAudioCtx();
  SFX.gameStart();
});

document.getElementById('gameover-to-title').addEventListener('click', () => {
  showTitleScreen();
});

// 커스텀 키보드 조작 처리
const heldKeys = { left: false, right: false };
const dirPressTime = { left: 0, right: 0 };
let activeDir = null;

function isAnyModalOpen() {
  return isPaused || isCodexOpen || isAchievementOpen || isShopOpen || isInventoryOpen || isSettingsOpen || isKeybindOpen;
}

document.addEventListener('keydown', (e) => {
  ensureAudioCtx();
  const code = getNormalizedKeyCode(e);
  if (!code) return;

  if (isKeybindOpen && listeningActionId) {
    e.preventDefault();
    e.stopPropagation();
    keybinds[listeningActionId] = code;
    listeningActionId = null;
    heldKeys.left = false;
    heldKeys.right = false;
    activeDir = null;
    saveKeybinds();
    syncKeybindHintTexts();
    renderKeybindList();
    SFX.buy();
    return;
  }

  if (isKeybindOpen) {
    if ((code === keybinds.pause || code === 'Escape') && !e.repeat) {
      e.preventDefault();
      listeningActionId = null;
      isKeybindOpen = false;
      keybindScreen.classList.remove('show');
      isSettingsOpen = true;
      settingsScreen.classList.add('show');
    }
    return;
  }

  if (document.activeElement === shopSearchInput && code !== keybinds.pause && code !== 'Escape') {
    return;
  }

  if (code === keybinds.pause && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if (e.repeat) return;
    e.preventDefault();
    if (isCodexOpen) {
      isCodexOpen = false;
      codexScreen.classList.remove('show');
      resumeAfterModalClose();
      return;
    }
    if (isInventoryOpen) {
      isInventoryOpen = false;
      inventoryScreen.classList.remove('show');
      resumeAfterModalClose();
      return;
    }
    if (isSettingsOpen) {
      isSettingsOpen = false;
      settingsScreen.classList.remove('show');
      resumeAfterModalClose();
      return;
    }
    if (isShopOpen) {
      isShopOpen = false;
      hideShopHoverTooltip();
      shopScreen.classList.remove('show');
      resumeAfterModalClose();
      return;
    }
    if (isAchievementOpen) {
      isAchievementOpen = false;
      achievementScreen.classList.remove('show');
      resumeAfterModalClose();
      return;
    }
    if (gameState === 'playing' && !isCountingDown) {
      if (isPaused) closePauseOverlay();
      else openPauseOverlay();
      return;
    }
  }

  if (code === keybinds.restart && !e.ctrlKey && !e.metaKey && !e.altKey && gameState !== 'title') {
    if (e.repeat) return;
    e.preventDefault();
    clearCountdownTimers();
    isPaused = false;
    closeAllSubModals();
    titleScreenEl.classList.remove('show');
    hideTooltip();
    resetFullGame();
    SFX.gameStart();
    return;
  }

  if (code === keybinds.openShop && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if (e.repeat) return;
    e.preventDefault();
    if (isShopOpen) {
      isShopOpen = false;
      hideShopHoverTooltip();
      shopScreen.classList.remove('show');
      resumeAfterModalClose();
    } else {
      if (gameState === 'playing') isPaused = true;
      openShopOverlay();
    }
    return;
  }

  if (code === keybinds.openCodex && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if (e.repeat) return;
    e.preventDefault();
    if (isCodexOpen) {
      isCodexOpen = false;
      codexScreen.classList.remove('show');
      resumeAfterModalClose();
    } else {
      if (gameState === 'playing') isPaused = true;
      openCodexOverlay();
    }
    return;
  }

  if (code === keybinds.moveLeft || code === keybinds.moveRight) {
    e.preventDefault();
    const dir = code === keybinds.moveLeft ? 'left' : 'right';
    if (!heldKeys[dir]) {
      heldKeys[dir] = true;
      dirPressTime[dir] = performance.now();
      activeDir = dir;
      if (handling.das > 0 && gameState === 'playing' && !isAnyModalOpen() && !isCountingDown) {
        paddle.x += (dir === 'left' ? -handling.tapStep : handling.tapStep);
        clampPaddle();
      }
    }
  }
});

document.addEventListener('keyup', (e) => {
  const code = getNormalizedKeyCode(e);
  if (code === keybinds.moveLeft) {
    heldKeys.left = false;
    activeDir = heldKeys.right ? 'right' : null;
  } else if (code === keybinds.moveRight) {
    heldKeys.right = false;
    activeDir = heldKeys.left ? 'left' : null;
  }
});

function clampPaddle() {
  if (paddle.x < 0) paddle.x = 0;
  if (paddle.x + paddle.width > LOGICAL_WIDTH) paddle.x = LOGICAL_WIDTH - paddle.width;
}

// 태블릿 터치 + 스타일러스/마우스 드래그 통합 제어
function movePaddleToClientX(clientX) {
  if (gameState !== 'playing' || isAnyModalOpen() || isCountingDown) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0) return;
  const logicalX = (clientX - rect.left) * (LOGICAL_WIDTH / rect.width);
  paddle.x = logicalX - paddle.width / 2;
  clampPaddle();
}

canvas.addEventListener('touchstart', (e) => {
  if (gameState !== 'playing' || isAnyModalOpen() || isCountingDown) return;
  e.preventDefault();
  ensureAudioCtx();
  if (e.touches.length > 0) {
    movePaddleToClientX(e.touches[0].clientX);
  }
}, { passive: false });

canvas.addEventListener('touchmove', (e) => {
  if (gameState !== 'playing' || isAnyModalOpen() || isCountingDown) return;
  e.preventDefault();
  if (e.touches.length > 0) {
    movePaddleToClientX(e.touches[0].clientX);
  }
}, { passive: false });

let isMouseDragging = false;
canvas.addEventListener('mousedown', (e) => {
  if (gameState !== 'playing' || isAnyModalOpen() || isCountingDown) return;
  isMouseDragging = true;
  movePaddleToClientX(e.clientX);
});
window.addEventListener('mousemove', (e) => {
  if (!isMouseDragging || gameState !== 'playing' || isAnyModalOpen() || isCountingDown) return;
  movePaddleToClientX(e.clientX);
});
window.addEventListener('mouseup', () => {
  isMouseDragging = false;
});

// 스테이지별 벽돌 & 장애물 구성
function initBricksForStage(stageNum) {
  brickConfig.rowCount = Math.min(stageNum, 6);
  bricks = [];
  patrolObstacles = [];

  for (let c = 0; c < brickConfig.columnCount; c++) {
    bricks[c] = [];
    for (let r = 0; r < brickConfig.rowCount; r++) {
      let hp = 1;
      let isSteel = false;

      if (stageNum >= 3 && r === 0) hp = 2;
      if (stageNum >= 5 && r === 1) hp = 2;
      if (stageNum >= 6 && r === 0) hp = 3;
      if (stageNum >= 8 && r === 1) hp = 3;

      if (stageNum >= 3) {
        const bottomRow = brickConfig.rowCount - 1;
        if (stageNum % 2 === 1) {
          if (r === bottomRow && (c === 1 || c === 4)) isSteel = true;
        } else {
          if (r === bottomRow && (c === 2 || c === 3)) isSteel = true;
        }
      }

      const drillEnabled = isSteel && activeDrill;
      bricks[c][r] = {
        x: c * (brickConfig.width + brickConfig.padding) + brickConfig.offsetLeft,
        y: r * (brickConfig.height + brickConfig.padding) + brickConfig.offsetTop,
        hp: drillEnabled ? 4 : (isSteel ? 999 : hp),
        maxHp: drillEnabled ? 4 : (isSteel ? 999 : hp),
        isSteel: drillEnabled ? false : isSteel,
        isDrillableSteel: drillEnabled,
        hitFlash: 0,
        status: 1
      };
    }
  }

  if (stageNum >= 4) {
    const barY = brickConfig.offsetTop + brickConfig.rowCount * (brickConfig.height + brickConfig.padding) + 24;
    patrolObstacles.push({
      x: 54,
      y: Math.min(barY, 320),
      width: 90,
      height: 12,
      vx: 2.0 + Math.min((stageNum - 4) * 0.3, 1.8)
    });
  }
  if (stageNum >= 6) {
    const barY2 = brickConfig.offsetTop + brickConfig.rowCount * (brickConfig.height + brickConfig.padding) + 60;
    patrolObstacles.push({
      x: LOGICAL_WIDTH - 144,
      y: Math.min(barY2, 365),
      width: 82,
      height: 12,
      vx: -(2.4 + Math.min((stageNum - 6) * 0.25, 1.8))
    });
  }
}

function getStageBaseSpeed() {
  const base = Math.min(6.0 + (stage - 1) * 0.25, 8.6);
  const odLv = getSkillLv('overdrive');
  const speedMult = [1.0, 1.10, 1.18, 1.25, 1.32][odLv];
  return base * speedMult;
}

function createBall(x, y, dx, dy, isMini = false) {
  const flameLv = getSkillLv('flame');
  const multiLv = getSkillLv('multiball');
  const speed = Math.hypot(dx, dy) || getStageBaseSpeed();

  let radius = isMini ? (multiLv >= 3 ? 7.2 : 6) : 7.5;
  if (hasEvo('supernova')) radius = isMini ? 8.5 : 10;
  else if (!isMini && (flameLv >= 4 || multiLv >= 3)) radius = 8.5;

  return {
    x,
    y,
    dx,
    dy,
    speed,
    radius,
    pierceTimer: 0,
    bounceStallCount: 0,
    paddleHitCooldown: 0,
    isMini,
    trail: []
  };
}

function recordBallCountAchievement() {
  if (balls.length > achStats.maxBalls) {
    achStats.maxBalls = balls.length;
    saveAchievementData();
    checkAchievements();
  }
}

function spawnStageBalls() {
  balls = [];
  const totalSpeed = getStageBaseSpeed();
  const startX = paddle.x + paddle.width / 2;
  const startY = paddle.y - 12;

  const launchAngle = Math.PI * 0.18;
  balls.push(createBall(startX, startY, totalSpeed * Math.sin(launchAngle), -totalSpeed * Math.cos(launchAngle)));

  const extraBalls = getSkillLv('multiball');
  for (let i = 0; i < extraBalls; i++) {
    const dir = i % 2 === 0 ? -1 : 1;
    const spread = Math.floor(i / 2) * 0.06;
    const angle = Math.PI * (0.16 + spread);
    balls.push(createBall(startX, startY, dir * totalSpeed * Math.sin(angle), -totalSpeed * Math.cos(angle)));
  }

  recordBallCountAchievement();
}

function getBallDamage() {
  const flameLv = getSkillLv('flame');
  const odLv = getSkillLv('overdrive');
  const odBonus = odLv >= 4 ? 2 : (odLv >= 2 ? 1 : 0);
  return 1 + flameLv + odBonus;
}

function getBrickBaseColor(b) {
  if (b.isSteel || b.isDrillableSteel) return '#94a3b8';
  if (b.hp >= 3) return '#c084fc';
  if (b.hp === 2) return '#38bdf8';
  return '#ffcc00';
}

function damageBrick(c, r, amount, source = 'ball', originBall = null) {
  if (c < 0 || c >= brickConfig.columnCount || r < 0 || r >= brickConfig.rowCount) return;
  const b = bricks[c][r];
  if (!b || b.status !== 1) return;

  const cx = b.x + brickConfig.width / 2;
  const cy = b.y + brickConfig.height / 2;

  if (b.isSteel) {
    b.hitFlash = 4;
    visualEffects.push({ type: 'spark', x: cx, y: cy, timer: 8 });
    if (source === 'ball') SFX.steel();
    return;
  }

  const prevColor = getBrickBaseColor(b);
  b.hp -= amount;
  b.hitFlash = 5;

  if (b.hp <= 0) {
    b.status = 0;
    comboCount++;
    const comboMult = 1 + getPermLv('permCombo') * 0.5;
    const comboBonus = comboCount >= 5 ? Math.floor(comboCount / 5) * 10 * comboMult : 0;
    const drillBonus = b.isDrillableSteel ? 150 : 0;
    const baseBrickGold = 10 + (b.maxHp - 1) * 10;
    const gainedGold = Math.max(5, Math.round((baseBrickGold + comboBonus + drillBonus) * getPermGoldMult()));
    gold += gainedGold;
    totalRunCoins += gainedGold;
    saveGold();

    if (totalRunCoins > achStats.maxCoins) {
      achStats.maxCoins = totalRunCoins;
      saveAchievementData();
      checkAchievements();
    }

    bricksBrokenCounter++;
    if (equippedEffect === 'pixelBurst') {
      spawnBrickParticles(cx, cy, prevColor, 14, 2.2);
      spawnBrickParticles(cx, cy, '#00ffcc', 6, 1.5);
    } else {
      spawnBrickParticles(cx, cy, prevColor, 10, 0);
    }
    if (equippedEffect === 'neonRing') {
      visualEffects.push({ type: 'ring', x: cx, y: cy, radius: 36, color: prevColor, timer: 12 });
    }
    spawnFloatingText(cx, cy - 5, `+${gainedGold.toLocaleString()} G`, '#ffcc00');
    triggerShake(source === 'explosion' ? 4.8 : 2.5, 6);
    SFX.brickBreak(comboCount);

    const isSupernova = hasEvo('supernova');
    const splitStep = isSupernova ? 8 : (getSkillLv('multiball') >= 4 ? 14 : 0);

    if (splitStep > 0 && bricksBrokenCounter % splitStep === 0 && balls.length < MAX_BALLS) {
      const ref = originBall || balls[0];
      if (ref) {
        const refSpeed = ref.speed || getStageBaseSpeed();
        const splitAngle = (Math.random() * 0.4 + 0.15) * (ref.dx >= 0 ? -1 : 1);
        const newDx = refSpeed * Math.sin(splitAngle);
        const newDy = -Math.abs(refSpeed * Math.cos(splitAngle));
        balls.push(createBall(cx, cy, newDx, newDy, true));
        visualEffects.push({ type: 'ring', x: cx, y: cy, radius: 28, color: isSupernova ? '#ff6b35' : '#00ffcc', timer: 14 });
        recordBallCountAchievement();
      }
    }
  } else {
    comboCount++;
    visualEffects.push({ type: 'hit', x: cx, y: cy, timer: 8 });
    spawnBrickParticles(cx, cy, '#ffffff', 5, 0);
    SFX.brickHit(comboCount);
  }

  if (source === 'ball') {
    const flameLv = getSkillLv('flame');

    if (hasEvo('supernova')) {
      visualEffects.push({ type: 'ring', x: cx, y: cy, radius: 66, color: '#ff6b35', timer: 13 });
      triggerShake(5.5, 9);
      SFX.explosion();
      for (let dc = -1; dc <= 1; dc++) {
        for (let dr = -1; dr <= 1; dr++) {
          if (dc === 0 && dr === 0) continue;
          damageBrick(c + dc, r + dr, 2, 'explosion');
        }
      }
    } else if (flameLv >= 3) {
      const splashDmg = flameLv >= 4 ? 2 : 1;
      visualEffects.push({ type: 'ring', x: cx, y: cy, radius: 42, color: '#fb923c', timer: 10 });
      triggerShake(3.4, 6);
      SFX.explosion();
      damageBrick(c - 1, r, splashDmg, 'explosion');
      damageBrick(c + 1, r, splashDmg, 'explosion');
      damageBrick(c, r - 1, 1, 'explosion');
      damageBrick(c, r + 1, 1, 'explosion');
    } else if (flameLv === 2) {
      visualEffects.push({ type: 'ring', x: cx, y: cy, radius: 32, color: '#fb923c', timer: 9 });
      damageBrick(c - 1, r, 1, 'explosion');
      damageBrick(c + 1, r, 1, 'explosion');
    }

    const lightLv = getSkillLv('lightning');
    if (lightLv > 0) {
      const chance = [0, 0.35, 0.55, 0.75, 0.90][lightLv];
      const maxTargets = [0, 1, 1, 2, 2][lightLv];
      const lightDmg = lightLv >= 4 ? 2 : 1;

      if (Math.random() < chance) {
        triggerLightningFrom(c, r, cx, cy, maxTargets, lightDmg);
      }
    }
  }
}

function triggerLightningFrom(c, r, cx, cy, maxTargets, dmg) {
  const targets = [];
  for (let tc = 0; tc < brickConfig.columnCount; tc++) {
    for (let tr = 0; tr < brickConfig.rowCount; tr++) {
      const targetBrick = bricks[tc][tr];
      if ((tc !== c || tr !== r) && targetBrick.status === 1 && !targetBrick.isSteel) {
        const dist = Math.hypot(tc - c, tr - r);
        if (dist <= 2.6) {
          targets.push({ c: tc, r: tr, dist });
        }
      }
    }
  }
  targets.sort((a, b2) => a.dist - b2.dist);
  const hitCount = Math.min(maxTargets, targets.length);
  if (hitCount > 0) SFX.lightning();

  for (let i = 0; i < hitCount; i++) {
    const t = targets[i];
    const tb = bricks[t.c][t.r];
    visualEffects.push({
      type: 'lightning',
      x1: cx,
      y1: cy,
      x2: tb.x + brickConfig.width / 2,
      y2: tb.y + brickConfig.height / 2,
      timer: 12
    });
    damageBrick(t.c, t.r, dmg, 'lightning');
  }
}

function isStageCleared() {
  for (let c = 0; c < brickConfig.columnCount; c++) {
    for (let r = 0; r < brickConfig.rowCount; r++) {
      const b = bricks[c][r];
      if (b.status === 1 && !b.isSteel) return false;
    }
  }
  return true;
}

function buildAvailableCardPool() {
  const pool = [];

  for (const evo of EVOLUTIONS) {
    if (!hasEvo(evo.id) && getSkillLv(evo.reqA) >= MAX_SKILL_LV && getSkillLv(evo.reqB) >= MAX_SKILL_LV) {
      pool.push({
        kind: 'evo',
        id: evo.id,
        title: evo.name,
        iconKey: evo.iconKey,
        tag: '초월 진화 ★',
        starsHtml: `${iconHtml('crown')} EVO`,
        desc: evo.desc,
        weight: 6
      });
    }
  }

  for (const s of SKILLS) {
    const lv = getSkillLv(s.id);
    if (lv >= MAX_SKILL_LV) continue;

    const nextLv = lv + 1;
    if (lv === 0) {
      pool.push({
        kind: 'skill',
        id: s.id,
        title: `${s.name} (Lv.1)`,
        iconKey: s.iconKey,
        tag: 'Lv.1 NEW',
        starsHtml: renderStars(1),
        desc: `<strong>[Lv.1]</strong>${s.levels[0]}`,
        weight: 2
      });
    } else {
      pool.push({
        kind: 'skill_up',
        id: s.id,
        title: `${s.name} (Lv.${lv} → Lv.${nextLv})`,
        iconKey: s.iconKey,
        tag: nextLv === MAX_SKILL_LV ? `Lv.${nextLv} MAX ▲` : `Lv.${nextLv} UP ▲`,
        starsHtml: renderStars(nextLv),
        desc: `<strong>[Lv.${nextLv}]</strong>${s.levels[nextLv - 1]}`,
        weight: 3
      });
    }
  }

  return pool;
}

function draftCards() {
  const pool = buildAvailableCardPool();
  const picked = [];
  const usedKeys = new Set();
  const cardLimit = getPermLv('permFourthCard') > 0 ? 4 : 3;

  while (picked.length < cardLimit && pool.length > 0) {
    const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
    let r = Math.random() * totalWeight;
    let chosenIdx = 0;
    for (let i = 0; i < pool.length; i++) {
      r -= pool[i].weight;
      if (r <= 0) {
        chosenIdx = i;
        break;
      }
    }
    const chosen = pool[chosenIdx];
    const uniqueKey = `${chosen.kind}:${chosen.id}`;
    if (!usedKeys.has(uniqueKey)) {
      usedKeys.add(uniqueKey);
      picked.push(chosen);
    }
    pool.splice(chosenIdx, 1);
  }

  if (picked.length === 0) {
    picked.push({
      kind: 'bonus',
      id: 'masterBonus',
      title: '풀 빌드 마스터 보너스',
      iconKey: 'trophy',
      tag: 'ALL MAX',
      starsHtml: `${iconHtml('crown')} MAX`,
      desc: '모든 스킬과 초월 진화를 마스터했습니다! 보너스 +1,500 골드를 획득합니다.'
    });
  }

  return picked;
}

function updateAugmentRerollUI() {
  const btn = document.getElementById('aug-reroll-btn');
  const txt = document.getElementById('aug-reroll-text');
  const tickets = consumables.rerollTicket || 0;
  txt.textContent = `증강 새로고침 (무료 ${freeRerollsLeft}회 / 티켓 ${tickets}장)`;
  btn.disabled = freeRerollsLeft <= 0 && tickets <= 0;
}

document.getElementById('aug-reroll-btn').addEventListener('click', () => {
  if (gameState !== 'augment') return;
  if (freeRerollsLeft > 0) {
    freeRerollsLeft--;
  } else if ((consumables.rerollTicket || 0) > 0) {
    consumables.rerollTicket--;
    saveConsumables();
  } else {
    return;
  }
  SFX.buy();
  updateAugmentRerollUI();
  renderAugmentCards();
});

function renderAugmentCards() {
  const cardsContainer = document.getElementById('augment-cards');
  cardsContainer.innerHTML = '';

  const options = draftCards();
  options.forEach((card) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    let cardClass = 'aug-card';
    if (card.kind === 'evo') cardClass += ' type-evo';
    else if (card.kind === 'skill_up') cardClass += ' type-lvlup';

    btn.className = cardClass;
    btn.innerHTML = `
      <div class="aug-card-top">
        <div class="aug-title-wrap">
          <span class="aug-title">${iconHtml(card.iconKey)} ${card.title}</span>
          <span class="aug-stars">${card.starsHtml}</span>
        </div>
        <span class="aug-tag">${card.tag}</span>
      </div>
      <div class="aug-desc">${card.desc}</div>
    `;
    btn.addEventListener('click', () => {
      applyCardSelection(card);
    });
    cardsContainer.appendChild(btn);
  });
}

function openAugmentSelection() {
  clearCountdownTimers();
  isPaused = false;
  closeAllSubModals();
  gameState = 'augment';
  syncTopBarForState();
  balls = [];
  lasers = [];
  seekers = [];
  visualEffects = [];
  patrolObstacles = [];
  particles = [];
  floatingTexts = [];

  const clearBonus = Math.round(stage * 60 * getPermGoldMult());
  gold += clearBonus;
  totalRunCoins += clearBonus;
  saveGold();

  if (totalRunCoins > achStats.maxCoins) {
    achStats.maxCoins = totalRunCoins;
  }

  SFX.levelUp(false);

  achStats.stagesCleared++;
  saveAchievementData();
  checkAchievements();

  ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  drawPaddle();
  drawHUD();

  document.getElementById('aug-stage-title').textContent = `STAGE ${stage} 클리어! (+${clearBonus.toLocaleString()} G)`;
  document.getElementById('aug-shop-text').textContent = `상점 열기 (보유 골드: ${gold.toLocaleString()} G)`;
  updateAugmentRerollUI();
  renderAugmentCards();

  const augScreen = document.getElementById('augment-screen');
  augScreen.scrollTop = 0;
  augScreen.classList.add('show');
}

function applyCardSelection(card) {
  if (gameState !== 'augment') return;
  gameState = 'transition';

  if (card.kind === 'skill' || card.kind === 'skill_up') {
    const newLv = Math.min(MAX_SKILL_LV, (skillLevels[card.id] || 0) + 1);
    skillLevels[card.id] = newLv;
    unlockSkillLevelInCodex(card.id, newLv);
    SFX.levelUp(false);

    if (card.id === 'aegis') {
      recalcPaddleWidth();
    }
  } else if (card.kind === 'evo') {
    evoOwned[card.id] = true;
    unlockEvoInCodex(card.id);
    SFX.levelUp(true);
  } else if (card.kind === 'bonus') {
    gold += 1500;
    totalRunCoins += 1500;
    saveGold();
    if (totalRunCoins > achStats.maxCoins) achStats.maxCoins = totalRunCoins;
    SFX.buy();
  }

  updateLoadoutUI();
  document.getElementById('augment-screen').classList.remove('show');

  stage++;
  if (stage > achStats.maxStage) {
    achStats.maxStage = stage;
  }
  saveAchievementData();
  checkAchievements();

  startStage(stage);
}

function triggerGameOver() {
  clearCountdownTimers();
  isPaused = false;
  closeAllSubModals();
  gameState = 'gameover';
  syncTopBarForState();
  saveGold();
  SFX.gameOver();
  document.getElementById('final-stage').textContent = stage;
  document.getElementById('final-coins').textContent = `${totalRunCoins.toLocaleString()} G`;
  document.getElementById('final-total-gold').textContent = `${gold.toLocaleString()} G`;
  renderRunBuildSummary();

  const reviveBtn = document.getElementById('revive-game-over');
  const cores = consumables.reviveCore || 0;
  reviveBtn.textContent = `긴급 부활 코어 사용 (${cores}개 보유)`;
  reviveBtn.disabled = cores <= 0;

  document.getElementById('game-over-screen').style.display = 'block';
}

document.getElementById('revive-game-over').addEventListener('click', () => {
  if (gameState !== 'gameover' || (consumables.reviveCore || 0) <= 0) return;
  consumables.reviveCore--;
  saveConsumables();

  document.getElementById('game-over-screen').style.display = 'none';
  gameState = 'playing';
  syncTopBarForState();

  shieldCount = Math.max(shieldCount, 1);
  paddle.x = (LOGICAL_WIDTH - paddle.width) / 2;
  paddle.lastFrameX = paddle.x;
  paddle.vx = 0;

  spawnStageBalls();
  SFX.shield();
  enqueueToast('aegis', '긴급 부활 발동!', '임시 방어막 1회가 전개되었습니다.');

  lastTime = performance.now();
  gameLoop(lastTime);
});

function updatePaddle(now, dtScale) {
  if (activeDir) {
    const elapsed = now - dirPressTime[activeDir];
    if (elapsed >= handling.das) {
      const moveAmount = handling.speed * dtScale;
      paddle.x += (activeDir === 'left' ? -moveAmount : moveAmount);
      clampPaddle();
    }
  }
  paddle.vx = (paddle.x - paddle.lastFrameX) / Math.max(dtScale, 0.1);
  paddle.lastFrameX = paddle.x;
}

function updatePatrolObstacles(dtScale) {
  for (const obs of patrolObstacles) {
    obs.x += obs.vx * dtScale;
    if (obs.x <= 14) {
      obs.x = 14;
      obs.vx = Math.abs(obs.vx);
    } else if (obs.x + obs.width >= LOGICAL_WIDTH - 14) {
      obs.x = LOGICAL_WIDTH - 14 - obs.width;
      obs.vx = -Math.abs(obs.vx);
    }
  }
}

function updateTurret(dtScale) {
  const isPlasmaStorm = hasEvo('plasmaStorm');
  const turretLv = getSkillLv('turret');
  if (!isPlasmaStorm && turretLv === 0) return;

  turretCooldown -= dtScale;
  if (turretCooldown <= 0) {
    SFX.laser();
    if (isPlasmaStorm) {
      lasers.push({ x: paddle.x + 8, y: paddle.y - 8, vx: 0, vy: -14, pierce: true, dmg: 2, kind: 'plasma' });
      lasers.push({ x: paddle.x + paddle.width - 8, y: paddle.y - 8, vx: 0, vy: -14, pierce: true, dmg: 2, kind: 'plasma' });
      turretCooldown = 34;
    } else if (turretLv === 4) {
      lasers.push({ x: paddle.x + 10, y: paddle.y - 8, vx: 0, vy: -12, pierce: false, dmg: 2, kind: 'laser' });
      lasers.push({ x: paddle.x + paddle.width / 2, y: paddle.y - 8, vx: 0, vy: -12, pierce: false, dmg: 2, kind: 'laser' });
      lasers.push({ x: paddle.x + paddle.width - 10, y: paddle.y - 8, vx: 0, vy: -12, pierce: false, dmg: 2, kind: 'laser' });
      turretCooldown = 48;
    } else if (turretLv === 3) {
      lasers.push({ x: paddle.x + 16, y: paddle.y - 8, vx: 0, vy: -11.5, pierce: false, dmg: 1, kind: 'laser' });
      lasers.push({ x: paddle.x + paddle.width - 16, y: paddle.y - 8, vx: 0, vy: -11.5, pierce: false, dmg: 1, kind: 'laser' });
      turretCooldown = 58;
    } else if (turretLv === 2) {
      lasers.push({ x: paddle.x + 16, y: paddle.y - 8, vx: 0, vy: -11, pierce: false, dmg: 1, kind: 'laser' });
      lasers.push({ x: paddle.x + paddle.width - 16, y: paddle.y - 8, vx: 0, vy: -11, pierce: false, dmg: 1, kind: 'laser' });
      turretCooldown = 68;
    } else {
      lasers.push({ x: paddle.x + paddle.width / 2, y: paddle.y - 8, vx: 0, vy: -11, pierce: false, dmg: 1, kind: 'laser' });
      turretCooldown = 86;
    }
  }
}

function spawnSeekerMissiles(count, dmg, splash = false) {
  SFX.laser();
  for (let i = 0; i < count; i++) {
    const offset = (i - (count - 1) / 2) * 18;
    seekers.push({
      x: paddle.x + paddle.width / 2 + offset,
      y: paddle.y - 10,
      vx: offset * 0.15,
      vy: -7.0,
      speed: 9.2,
      dmg,
      splash
    });
  }
}

function updateSeekers(dtScale) {
  const isAegisEvo = hasEvo('aegisBarrage');
  const seekerLv = getSkillLv('seeker');

  if (isAegisEvo || seekerLv > 0) {
    seekerCooldown -= dtScale;
    if (seekerCooldown <= 0) {
      if (isAegisEvo) {
        spawnSeekerMissiles(2, 3, true);
        seekerCooldown = 52;
      } else {
        const cd = [0, 150, 126, 104, 84][seekerLv];
        const count = seekerLv >= 4 ? 2 : 1;
        const dmg = [0, 1, 2, 2, 3][seekerLv];
        spawnSeekerMissiles(count, dmg, seekerLv >= 4);
        seekerCooldown = cd;
      }
    }
  }

  for (let i = seekers.length - 1; i >= 0; i--) {
    const m = seekers[i];

    let target = null;
    let bestDist = Infinity;
    for (let c = 0; c < brickConfig.columnCount; c++) {
      for (let r = 0; r < brickConfig.rowCount; r++) {
        const b = bricks[c][r];
        if (b.status === 1 && !b.isSteel) {
          const tx = b.x + brickConfig.width / 2;
          const ty = b.y + brickConfig.height / 2;
          const d = Math.hypot(tx - m.x, ty - m.y);
          if (d < bestDist) {
            bestDist = d;
            target = { c, r, x: tx, y: ty };
          }
        }
      }
    }

    if (target) {
      const desiredAngle = Math.atan2(target.y - m.y, target.x - m.x);
      const curAngle = Math.atan2(m.vy, m.vx);
      let diff = desiredAngle - curAngle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      const newAngle = curAngle + Math.max(-0.18 * dtScale, Math.min(0.18 * dtScale, diff));
      m.vx = Math.cos(newAngle) * m.speed;
      m.vy = Math.sin(newAngle) * m.speed;
    }

    m.x += m.vx * dtScale;
    m.y += m.vy * dtScale;

    if (m.y < -15 || m.x < -15 || m.x > LOGICAL_WIDTH + 15) {
      seekers.splice(i, 1);
      continue;
    }

    let exploded = false;
    for (let c = 0; c < brickConfig.columnCount; c++) {
      for (let r = 0; r < brickConfig.rowCount; r++) {
        const b = bricks[c][r];
        if (b.status === 1 && m.x >= b.x && m.x <= b.x + brickConfig.width && m.y >= b.y && m.y <= b.y + brickConfig.height) {
          damageBrick(c, r, m.dmg, 'missile');
          if (m.splash) {
            visualEffects.push({ type: 'ring', x: m.x, y: m.y, radius: 44, color: '#38bdf8', timer: 11 });
            triggerShake(3.4, 6);
            damageBrick(c - 1, r, 2, 'explosion');
            damageBrick(c + 1, r, 2, 'explosion');
          } else {
            visualEffects.push({ type: 'ring', x: m.x, y: m.y, radius: 22, color: '#38bdf8', timer: 9 });
          }
          exploded = true;
          break;
        }
      }
      if (exploded) break;
    }

    if (exploded) {
      seekers.splice(i, 1);
    }
  }
}

function firePaddleBounceProjectiles(hitX) {
  if (hasEvo('dimensionCrush')) {
    visualEffects.push({ type: 'ring', x: hitX, y: paddle.y, radius: 48, color: '#a855f7', timer: 12 });
    triggerShake(3.4, 6);
    for (let px = 24; px <= LOGICAL_WIDTH - 24; px += 48) {
      lasers.push({ x: px, y: paddle.y - 8, vx: 0, vy: -15, pierce: true, dmg: 2, kind: 'dimension' });
    }
  } else {
    const swLv = getSkillLv('shockwave');
    if (swLv > 0) {
      const dmg = swLv >= 3 ? 2 : 1;
      if (swLv >= 4) {
        const angles = [-0.42, -0.21, 0, 0.21, 0.42];
        for (const a of angles) {
          lasers.push({ x: hitX, y: paddle.y - 8, vx: Math.sin(a) * 11, vy: -Math.cos(a) * 11, pierce: false, dmg, kind: 'wave' });
        }
      } else if (swLv >= 2) {
        const angles = [-0.26, 0, 0.26];
        for (const a of angles) {
          lasers.push({ x: hitX, y: paddle.y - 8, vx: Math.sin(a) * 11, vy: -Math.cos(a) * 11, pierce: false, dmg, kind: 'wave' });
        }
      } else {
        lasers.push({ x: hitX, y: paddle.y - 8, vx: 0, vy: -11, pierce: false, dmg, kind: 'wave' });
      }
    }
  }

  const aegisLv = getSkillLv('aegis');
  if (aegisLv >= 4) {
    lasers.push({ x: paddle.x + 10, y: paddle.y - 8, vx: -1.5, vy: -11.5, pierce: false, dmg: 1, kind: 'aegis' });
    lasers.push({ x: paddle.x + paddle.width - 10, y: paddle.y - 8, vx: 1.5, vy: -11.5, pierce: false, dmg: 1, kind: 'aegis' });
  } else if (aegisLv >= 2) {
    lasers.push({ x: hitX, y: paddle.y - 8, vx: 0, vy: -11.5, pierce: false, dmg: 1, kind: 'aegis' });
  }
}

function updateLasers(dtScale) {
  const isPlasmaStorm = hasEvo('plasmaStorm');

  for (let i = lasers.length - 1; i >= 0; i--) {
    const l = lasers[i];
    l.x += (l.vx || 0) * dtScale;
    l.y += l.vy * dtScale;

    if (l.y < 0 || l.x < 0 || l.x > LOGICAL_WIDTH) {
      lasers.splice(i, 1);
      continue;
    }

    let blockedByPatrol = false;
    for (const obs of patrolObstacles) {
      if (l.x >= obs.x && l.x <= obs.x + obs.width && l.y >= obs.y && l.y <= obs.y + obs.height) {
        visualEffects.push({ type: 'spark', x: l.x, y: obs.y + obs.height, timer: 6 });
        blockedByPatrol = true;
        break;
      }
    }
    if (blockedByPatrol && !l.pierce) {
      lasers.splice(i, 1);
      continue;
    }

    let hit = false;
    let blockedBySteel = false;
    for (let c = 0; c < brickConfig.columnCount; c++) {
      for (let r = 0; r < brickConfig.rowCount; r++) {
        const b = bricks[c][r];
        if (b.status === 1 && l.x >= b.x && l.x <= b.x + brickConfig.width && l.y >= b.y && l.y <= b.y + brickConfig.height) {
          damageBrick(c, r, l.dmg || 1, 'laser');
          if (isPlasmaStorm && l.kind === 'plasma' && !b.isSteel) {
            triggerLightningFrom(c, r, b.x + brickConfig.width / 2, b.y + brickConfig.height / 2, 4, 3);
          }
          if (b.isSteel) {
            blockedBySteel = true;
            break;
          }
          hit = true;
          if (!l.pierce) break;
        }
      }
      if (blockedBySteel || (hit && !l.pierce)) break;
    }

    if (blockedBySteel || (hit && !l.pierce)) {
      lasers.splice(i, 1);
    }
  }
}

function enforceMinVerticalSpeed(b) {
  const speed = b.speed || Math.hypot(b.dx, b.dy);
  const minVy = speed * 0.48;
  if (Math.abs(b.dy) < minVy) {
    const signY = b.dy >= 0 ? 1 : -1;
    const signX = b.dx >= 0 ? 1 : -1;
    b.dy = signY * minVy;
    b.dx = signX * Math.sqrt(Math.max(0, speed * speed - b.dy * b.dy));
  }
}

function nudgeBallOutOfLoop(b) {
  const speed = b.speed || Math.hypot(b.dx, b.dy) || getStageBaseSpeed();
  const curAngle = Math.atan2(b.dx, b.dy);
  const sign = Math.random() < 0.5 ? -1 : 1;
  const nextAngle = Math.max(-1.05, Math.min(1.05, curAngle + sign * 0.24));
  b.dx = speed * Math.sin(nextAngle);
  b.dy = speed * Math.cos(nextAngle);
  enforceMinVerticalSpeed(b);
  b.bounceStallCount = 0;
  visualEffects.push({ type: 'spark', x: b.x, y: b.y, timer: 8 });
}

function updateBalls(dtScale) {
  const dmg = getBallDamage();
  const isDimension = hasEvo('dimensionCrush');
  const odLv = getSkillLv('overdrive');

  for (let i = balls.length - 1; i >= 0; i--) {
    const b = balls[i];
    if (b.pierceTimer > 0) b.pierceTimer -= dtScale;
    if (b.paddleHitCooldown > 0) b.paddleHitCooldown -= dtScale;

    b.trail.push({ x: b.x, y: b.y });
    if (b.trail.length > 6) b.trail.shift();

    if (equippedEffect === 'starlight' && Math.random() < 0.45) {
      particles.push({
        x: b.x + (Math.random() - 0.5) * 6,
        y: b.y + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        size: 2.2 + Math.random() * 1.8,
        color: Math.random() < 0.5 ? '#fde047' : '#ffffff',
        life: 12,
        maxLife: 12
      });
    }

    const totalDist = Math.hypot(b.dx * dtScale, b.dy * dtScale);
    const subSteps = Math.max(1, Math.ceil(totalDist / Math.max(b.radius * 0.85, 5)));
    const stepScale = dtScale / subSteps;
    let ballLost = false;
    let nonPaddleBounce = false;

    for (let step = 0; step < subSteps; step++) {
      let nextX = b.x + b.dx * stepScale;
      let nextY = b.y + b.dy * stepScale;

      let brickHit = false;
      for (let c = 0; c < brickConfig.columnCount; c++) {
        for (let r = 0; r < brickConfig.rowCount; r++) {
          const br = bricks[c][r];
          if (br.status === 1) {
            if (
              nextX + b.radius > br.x &&
              nextX - b.radius < br.x + brickConfig.width &&
              nextY + b.radius > br.y &&
              nextY - b.radius < br.y + brickConfig.height
            ) {
              const canPierce = (b.pierceTimer > 0 || isDimension) && !br.isSteel;
              if (!canPierce) {
                const overlapLeft = (nextX + b.radius) - br.x;
                const overlapRight = (br.x + brickConfig.width) - (nextX - b.radius);
                const overlapTop = (nextY + b.radius) - br.y;
                const overlapBottom = (br.y + brickConfig.height) - (nextY - b.radius);
                const minOverlapX = Math.min(overlapLeft, overlapRight);
                const minOverlapY = Math.min(overlapTop, overlapBottom);

                if (minOverlapX < minOverlapY) {
                  b.dx = -b.dx;
                  nextX = overlapLeft < overlapRight ? br.x - b.radius : br.x + brickConfig.width + b.radius;
                } else {
                  b.dy = -b.dy;
                  nextY = overlapTop < overlapBottom ? br.y - b.radius : br.y + brickConfig.height + b.radius;
                }
                enforceMinVerticalSpeed(b);
                nonPaddleBounce = true;
              }
              damageBrick(c, r, dmg, 'ball', b);
              brickHit = true;
              break;
            }
          }
        }
        if (brickHit) break;
      }

      for (const obs of patrolObstacles) {
        if (
          nextX + b.radius > obs.x &&
          nextX - b.radius < obs.x + obs.width &&
          nextY + b.radius > obs.y &&
          nextY - b.radius < obs.y + obs.height
        ) {
          const overlapLeft = (nextX + b.radius) - obs.x;
          const overlapRight = (obs.x + obs.width) - (nextX - b.radius);
          const overlapTop = (nextY + b.radius) - obs.y;
          const overlapBottom = (obs.y + obs.height) - (nextY - b.radius);
          const minOverlapX = Math.min(overlapLeft, overlapRight);
          const minOverlapY = Math.min(overlapTop, overlapBottom);

          if (minOverlapX < minOverlapY) {
            b.dx = -b.dx;
            nextX = overlapLeft < overlapRight ? obs.x - b.radius : obs.x + obs.width + b.radius;
          } else {
            b.dy = -b.dy;
            nextY = overlapTop < overlapBottom ? obs.y - b.radius : obs.y + obs.height + b.radius;
          }
          enforceMinVerticalSpeed(b);
          nonPaddleBounce = true;
          visualEffects.push({ type: 'spark', x: nextX, y: obs.y + obs.height / 2, timer: 7 });
          SFX.steel();
          break;
        }
      }

      if (nextX - b.radius < 0) {
        b.dx = Math.abs(b.dx);
        nextX = b.radius;
        nonPaddleBounce = true;
      } else if (nextX + b.radius > LOGICAL_WIDTH) {
        b.dx = -Math.abs(b.dx);
        nextX = LOGICAL_WIDTH - b.radius;
        nonPaddleBounce = true;
      }

      if (nextY - b.radius < 0) {
        b.dy = Math.abs(b.dy);
        nextY = b.radius;
        nonPaddleBounce = true;
      }

      // 막대 상단 및 측면/하단 끼임 방지 충돌 처리
      if (b.paddleHitCooldown <= 0) {
        const prevBottom = b.y + b.radius;
        const nextBottom = nextY + b.radius;

        if (b.dy > 0 && prevBottom <= paddle.y + 6 && nextBottom >= paddle.y) {
          const denom = nextBottom - prevBottom;
          const t = denom > 0 ? Math.max(0, Math.min(1, (paddle.y - prevBottom) / denom)) : 0;
          const hitX = b.x + (nextX - b.x) * t;

          if (hitX + b.radius >= paddle.x && hitX - b.radius <= paddle.x + paddle.width) {
            comboCount = 0;
            b.bounceStallCount = 0;
            b.paddleHitCooldown = 4;
            nonPaddleBounce = false;
            SFX.paddle();

            const paddleCenter = paddle.x + paddle.width / 2;
            const hitPos = Math.max(-1, Math.min(1, (hitX - paddleCenter) / (paddle.width / 2)));

            const incomingAngle = Math.atan2(b.dx, Math.abs(b.dy));
            let bounceAngle = incomingAngle;

            const edgeThreshold = 0.70;
            if (Math.abs(hitPos) > edgeThreshold) {
              const edgeRatio = (Math.abs(hitPos) - edgeThreshold) / (1 - edgeThreshold);
              const maxEdgeBend = Math.PI * 0.09;
              bounceAngle += Math.sign(hitPos) * edgeRatio * maxEdgeBend;
            }

            const maxSpinAngle = Math.PI * 0.14;
            const spinAngle = Math.max(-maxSpinAngle, Math.min(maxSpinAngle, paddle.vx * 0.018));
            bounceAngle += spinAngle;

            const minAngle = 0.09;
            const maxAngle = Math.PI * 0.32;
            if (Math.abs(bounceAngle) < minAngle) {
              const fallbackDir = paddle.vx !== 0
                ? Math.sign(paddle.vx)
                : (hitPos !== 0 ? Math.sign(hitPos) : (b.dx >= 0 ? 1 : -1));
              bounceAngle = fallbackDir * minAngle;
            }
            bounceAngle = Math.max(-maxAngle, Math.min(maxAngle, bounceAngle));

            b.dx = b.speed * Math.sin(bounceAngle);
            b.dy = -Math.abs(b.speed * Math.cos(bounceAngle));

            const remScale = stepScale * (1 - t);
            b.x = Math.max(b.radius, Math.min(LOGICAL_WIDTH - b.radius, hitX + b.dx * remScale));
            b.y = paddle.y - b.radius + b.dy * remScale;

            visualEffects.push({ type: 'spark', x: hitX, y: paddle.y, timer: 6 });
            firePaddleBounceProjectiles(hitX);

            if (odLv > 0 && Math.abs(paddle.vx) > 4.2) {
              const pierceFrames = [0, 60, 90, 120, 150][odLv];
              b.pierceTimer = Math.max(b.pierceTimer, pierceFrames);
              visualEffects.push({ type: 'ring', x: hitX, y: paddle.y, radius: 34, color: '#00ffcc', timer: 11 });
            }
            continue;
          }
        } else if (
          nextX + b.radius > paddle.x &&
          nextX - b.radius < paddle.x + paddle.width &&
          nextY + b.radius > paddle.y &&
          nextY - b.radius < paddle.y + paddle.height
        ) {
          b.bounceStallCount = 0;
          b.paddleHitCooldown = 5;
          SFX.paddle();

          const overlapLeft = (nextX + b.radius) - paddle.x;
          const overlapRight = (paddle.x + paddle.width) - (nextX - b.radius);
          const overlapBottom = (paddle.y + paddle.height) - (nextY - b.radius);

          // 막대 하단이나 우/좌측에 걸렸을 때 벽과 막대 사이에 끼지 않도록 바깥쪽으로 확실히 분리
          if (overlapBottom < overlapLeft && overlapBottom < overlapRight) {
            nextY = paddle.y + paddle.height + b.radius + 1;
            b.dy = Math.abs(b.dy);
            const pushDir = nextX >= paddle.x + paddle.width / 2 ? 1 : -1;
            b.dx = Math.abs(b.dx || b.speed * 0.5) * pushDir;
          } else if (overlapLeft < overlapRight) {
            nextX = paddle.x - b.radius - 1;
            b.dx = -Math.abs(b.dx || b.speed * 0.6);
            b.dy = -Math.abs(b.dy || b.speed * 0.6);
          } else {
            nextX = paddle.x + paddle.width + b.radius + 1;
            b.dx = Math.abs(b.dx || b.speed * 0.6);
            b.dy = -Math.abs(b.dy || b.speed * 0.6);
          }

          if (nextX + b.radius > LOGICAL_WIDTH) {
            nextX = LOGICAL_WIDTH - b.radius;
            b.dx = -Math.abs(b.dx);
            b.dy = Math.abs(b.dy || b.speed * 0.7);
          } else if (nextX - b.radius < 0) {
            nextX = b.radius;
            b.dx = Math.abs(b.dx);
            b.dy = Math.abs(b.dy || b.speed * 0.7);
          }

          const curSpeed = Math.hypot(b.dx, b.dy) || b.speed;
          b.dx = (b.dx / curSpeed) * b.speed;
          b.dy = (b.dy / curSpeed) * b.speed;
          enforceMinVerticalSpeed(b);
        }
      }

      if (nextY + b.radius > LOGICAL_HEIGHT) {
        if (shieldCount > 0) {
          shieldCount--;
          shieldFlashTimer = 18;
          b.bounceStallCount = 0;
          b.dy = -Math.abs(b.dy);
          b.x = nextX;
          b.y = LOGICAL_HEIGHT - b.radius - 2;

          SFX.shield();
          triggerShake(5.0, 9);
          visualEffects.push({ type: 'ring', x: b.x, y: LOGICAL_HEIGHT - 4, radius: 54, color: '#00ffcc', timer: 14 });

          if (hasEvo('aegisBarrage')) {
            spawnSeekerMissiles(6, 4, true);
          }
          continue;
        } else {
          balls.splice(i, 1);
          ballLost = true;
          break;
        }
      }

      b.x = nextX;
      b.y = nextY;
    }

    if (ballLost) continue;

    if (nonPaddleBounce) {
      b.bounceStallCount = (b.bounceStallCount || 0) + 1;
      if (b.bounceStallCount >= 10) {
        nudgeBallOutOfLoop(b);
      }
    }
  }
}

function drawBricks(dtScale) {
  for (let c = 0; c < brickConfig.columnCount; c++) {
    for (let r = 0; r < brickConfig.rowCount; r++) {
      const b = bricks[c][r];
      if (b.status === 1) {
        if (b.hitFlash > 0) b.hitFlash -= dtScale;

        drawRoundedRect(ctx, b.x, b.y, brickConfig.width, brickConfig.height, 4);

        if (b.isSteel) {
          ctx.fillStyle = b.hitFlash > 0 ? '#cbd5e1' : '#475569';
          ctx.fill();
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(b.x + 6, b.y + 5, 3.5, 3.5);
          ctx.fillRect(b.x + brickConfig.width - 9.5, b.y + 5, 3.5, 3.5);
          ctx.fillRect(b.x + 6, b.y + brickConfig.height - 8.5, 3.5, 3.5);
          ctx.fillRect(b.x + brickConfig.width - 9.5, b.y + brickConfig.height - 8.5, 3.5, 3.5);
          continue;
        }

        if (b.isDrillableSteel) {
          ctx.fillStyle = b.hitFlash > 0 ? '#ffffff' : '#64748b';
          ctx.fill();
          ctx.strokeStyle = '#fb923c';
          ctx.lineWidth = 1.8;
          ctx.stroke();

          ctx.font = 'bold 13px sans-serif';
          ctx.fillStyle = '#fde047';
          ctx.textAlign = 'center';
          ctx.fillText(b.hp, b.x + brickConfig.width / 2, b.y + 15.5);
          ctx.textAlign = 'left';
          continue;
        }

        if (b.hitFlash > 0) {
          ctx.fillStyle = '#ffffff';
        } else if (b.kind === 'bomb') {
          ctx.fillStyle = '#ff3b5c';
        } else if (b.kind === 'gold') {
          ctx.fillStyle = '#f59e0b';
        } else if (b.kind === 'shielded') {
          ctx.fillStyle = '#1e3a8a';
        } else if (b.hp >= 4) {
          ctx.fillStyle = '#a855f7';
        } else if (b.hp === 3) {
          ctx.fillStyle = '#c084fc';
        } else if (b.hp === 2) {
          ctx.fillStyle = '#38bdf8';
        } else {
          ctx.fillStyle = '#ffcc00';
        }
        ctx.fill();

        if (b.kind === 'shielded') {
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1.8;
          ctx.stroke();
        } else if (b.kind === 'bomb') {
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        } else if (b.kind === 'gold') {
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        const labelText = b.kind === 'bomb'
          ? (b.hp > 1 ? `B${b.hp}` : 'B')
          : b.kind === 'gold'
            ? (b.hp > 1 ? `G${b.hp}` : 'G')
            : (b.hp > 1 ? String(b.hp) : '');

        if (labelText) {
          ctx.font = 'bold 12px sans-serif';
          ctx.fillStyle = b.kind === 'shielded' ? '#e0f2fe' : '#090d16';
          ctx.textAlign = 'center';
          ctx.fillText(labelText, b.x + brickConfig.width / 2, b.y + 15.5);
          ctx.textAlign = 'left';
        }
      }
    }
  }
}

function drawPatrolObstacles() {
  for (const obs of patrolObstacles) {
    drawRoundedRect(ctx, obs.x, obs.y, obs.width, obs.height, 5);
    ctx.fillStyle = '#64748b';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(obs.x + obs.width / 2 - 11, obs.y + 3.5, 22, 5);
  }
}

function drawBalls() {
  const isDimension = hasEvo('dimensionCrush');
  const isSupernova = hasEvo('supernova');
  const skin = getEquippedSkinObj();
  const rainbowHue = (performance.now() * 0.14) % 360;

  for (const b of balls) {
    let mainColor = skin.ballColor === 'rainbow' ? `hsl(${rainbowHue}, 95%, 60%)` : skin.ballColor;
    let trailStyleFn = (alpha) =>
      skin.trailRgb === 'rainbow'
        ? `hsla(${rainbowHue}, 95%, 60%, ${alpha})`
        : `rgba(${skin.trailRgb}, ${alpha})`;

    if (isDimension || b.pierceTimer > 0) {
      mainColor = '#00ffcc';
      trailStyleFn = (alpha) => `rgba(0, 255, 204, ${alpha})`;
    } else if (isSupernova || getSkillLv('flame') > 0) {
      mainColor = '#ff6b35';
      trailStyleFn = (alpha) => `rgba(255, 107, 53, ${alpha})`;
    }

    for (let t = 0; t < b.trail.length; t++) {
      const pt = b.trail[t];
      const ratio = (t + 1) / (b.trail.length + 1);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, b.radius * (0.45 + ratio * 0.45), 0, Math.PI * 2);
      ctx.fillStyle = trailStyleFn(ratio * 0.28);
      ctx.fill();
      ctx.closePath();
    }

    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    ctx.fillStyle = mainColor;
    if (isDimension || b.pierceTimer > 0 || isSupernova || skin.id === 'rainbow') {
      ctx.shadowColor = mainColor;
      ctx.shadowBlur = 12;
    }
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.closePath();
  }
}

function drawPaddle() {
  const skin = getEquippedSkinObj();
  const rainbowHue = (performance.now() * 0.14) % 360;
  const paddleColor = skin.paddleColor === 'rainbow' ? `hsl(${rainbowHue}, 95%, 58%)` : skin.paddleColor;

  drawRoundedRect(ctx, paddle.x, paddle.y, paddle.width, paddle.height, 5);
  ctx.fillStyle = paddleColor;
  ctx.fill();

  const edgeW = paddle.width * 0.15;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fillRect(paddle.x + 2, paddle.y + 1.5, edgeW - 2, 3.5);
  ctx.fillRect(paddle.x + paddle.width - edgeW, paddle.y + 1.5, edgeW - 2, 3.5);

  const turretLv = getSkillLv('turret');
  if (hasEvo('plasmaStorm') || turretLv >= 4) {
    ctx.fillStyle = hasEvo('plasmaStorm') ? '#ff3b5c' : '#ffcc00';
    ctx.fillRect(paddle.x + 6, paddle.y - 5, 5, 5);
    ctx.fillRect(paddle.x + paddle.width / 2 - 2.5, paddle.y - 5, 5, 5);
    ctx.fillRect(paddle.x + paddle.width - 11, paddle.y - 5, 5, 5);
  } else if (turretLv >= 2) {
    ctx.fillStyle = '#ffcc00';
    ctx.fillRect(paddle.x + 12, paddle.y - 5, 6, 5);
    ctx.fillRect(paddle.x + paddle.width - 18, paddle.y - 5, 6, 5);
  } else if (turretLv === 1) {
    ctx.fillStyle = '#ffcc00';
    ctx.fillRect(paddle.x + paddle.width / 2 - 3, paddle.y - 5, 6, 5);
  }
}

function drawParticlesAndFloatingTexts(dtScale) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dtScale;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    p.x += p.vx * dtScale;
    p.y += p.vy * dtScale;
    p.vy += 0.16 * dtScale;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    ctx.restore();
  }

  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.life -= dtScale;
    if (ft.life <= 0) {
      floatingTexts.splice(i, 1);
      continue;
    }
    ft.y += ft.vy * dtScale;

    ctx.save();
    ctx.globalAlpha = Math.min(1, (ft.life / ft.maxLife) * 1.4);
    ctx.font = 'bold 13px sans-serif';
    ctx.fillStyle = ft.color;
    ctx.textAlign = 'center';
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }
}

function drawLasersSeekersAndEffects(dtScale) {
  for (const l of lasers) {
    if (l.kind === 'wave' || l.kind === 'aegis') {
      ctx.fillStyle = l.kind === 'aegis' ? '#00ffcc' : '#38bdf8';
      ctx.beginPath();
      ctx.arc(l.x, l.y, 4.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (l.kind === 'dimension') {
      ctx.fillStyle = '#c084fc';
      ctx.fillRect(l.x - 2.5, l.y - 12, 5, 16);
    } else {
      ctx.fillStyle = l.pierce ? '#ff3b5c' : '#ffcc00';
      ctx.fillRect(l.x - 2, l.y - 10, 4, 14);
    }
  }

  for (const m of seekers) {
    const angle = Math.atan2(m.vy, m.vx);
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(angle);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(8, 0);
    ctx.lineTo(-5, -4.5);
    ctx.lineTo(-5, 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  if (shieldCount > 0 || shieldFlashTimer > 0) {
    if (shieldFlashTimer > 0) shieldFlashTimer -= dtScale;
    ctx.strokeStyle = shieldCount > 0 ? 'rgba(0, 255, 204, 0.65)' : 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = shieldCount >= 2 ? 4 : 2.5;
    ctx.beginPath();
    ctx.moveTo(0, LOGICAL_HEIGHT - 2);
    ctx.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT - 2);
    ctx.stroke();
  }

  for (let i = visualEffects.length - 1; i >= 0; i--) {
    const fx = visualEffects[i];
    fx.timer -= dtScale;
    if (fx.timer <= 0) {
      visualEffects.splice(i, 1);
      continue;
    }
    if (fx.type === 'lightning') {
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(fx.x1, fx.y1);
      ctx.lineTo((fx.x1 + fx.x2) / 2 + (Math.random() - 0.5) * 18, (fx.y1 + fx.y2) / 2 + (Math.random() - 0.5) * 18);
      ctx.lineTo(fx.x2, fx.y2);
      ctx.stroke();
    } else if (fx.type === 'ring') {
      ctx.strokeStyle = fx.color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, fx.radius * (1 - fx.timer / 16), 0, Math.PI * 2);
      ctx.stroke();
    } else if (fx.type === 'spark') {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, 5 * (fx.timer / 8), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawCanvasCoinHUD(x, y, amount) {
  ctx.save();
  ctx.translate(x, y - 5.5);
  ctx.beginPath();
  ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 204, 0, 0.25)';
  ctx.fill();
  ctx.strokeStyle = '#ffcc00';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, -3.6);
  ctx.lineTo(0, 3.6);
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  ctx.font = 'bold 16px sans-serif';
  ctx.fillStyle = '#ffcc00';
  ctx.textAlign = 'left';
  ctx.fillText(`${amount.toLocaleString()} G`, x + 13, y);
}

function drawCanvasShieldBadge(cx, cy, count) {
  ctx.save();
  ctx.translate(cx - 14, cy - 11.5);
  ctx.beginPath();
  ctx.moveTo(6, 0);
  ctx.lineTo(12, 2.4);
  ctx.lineTo(12, 7.4);
  ctx.quadraticCurveTo(12, 11.8, 6, 13.8);
  ctx.quadraticCurveTo(0, 11.8, 0, 7.4);
  ctx.lineTo(0, 2.4);
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 255, 204, 0.25)';
  ctx.fill();
  ctx.strokeStyle = '#00ffcc';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();

  ctx.font = 'bold 14px sans-serif';
  ctx.fillStyle = '#5eead4';
  ctx.textAlign = 'left';
  ctx.fillText(`x${count}`, cx + 2, cy);
}

function drawHUD() {
  drawCanvasCoinHUD(22, 28, gold);

  if (shieldCount > 0) {
    drawCanvasShieldBadge(LOGICAL_WIDTH / 2, 28, shieldCount);
  }

  ctx.font = 'bold 16px sans-serif';
  ctx.fillStyle = '#00ffcc';
  ctx.textAlign = 'right';
  ctx.fillText(`STAGE ${stage}`, LOGICAL_WIDTH - 16, 28);
  ctx.textAlign = 'left';
}

function gameLoop(now = performance.now()) {
  if (gameState !== 'playing' || isAnyModalOpen() || isCountingDown) return;

  const dtScale = Math.min((now - lastTime) / 16.667, 2.5);
  lastTime = now;

  ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  updatePaddle(now, dtScale);
  updatePatrolObstacles(dtScale);
  updateTurret(dtScale);
  updateSeekers(dtScale);
  updateLasers(dtScale);
  updateBalls(dtScale);

  if (isStageCleared()) {
    openAugmentSelection();
    return;
  }

  if (balls.length === 0) {
    triggerGameOver();
    return;
  }

  ctx.save();
  if (shakeTimer > 0) {
    shakeTimer -= dtScale;
    const sx = (Math.random() - 0.5) * 2 * shakeIntensity;
    const sy = (Math.random() - 0.5) * 2 * shakeIntensity;
    ctx.translate(sx, sy);
    if (shakeTimer <= 0) shakeIntensity = 0;
  }

  drawBricks(dtScale);
  drawPatrolObstacles();
  drawLasersSeekersAndEffects(dtScale);
  drawParticlesAndFloatingTexts(dtScale);
  drawBalls();
  drawPaddle();
  ctx.restore();

  drawHUD();

  animId = requestAnimationFrame(gameLoop);
}

function startStage(stageNum) {
  clearCountdownTimers();
  if (animId) cancelAnimationFrame(animId);
  isPaused = false;
  gameState = 'playing';
  syncTopBarForState();
  lastTime = performance.now();
  lasers = [];
  seekers = [];
  visualEffects = [];
  particles = [];
  floatingTexts = [];
  turretCooldown = 30;
  seekerCooldown = 45;
  comboCount = 0;

  const aegisLv = getSkillLv('aegis');
  const stageBaseShield = hasEvo('aegisBarrage') ? 3 : [0, 1, 1, 2, 2][aegisLv];
  shieldCount = Math.max(shieldCount, stageBaseShield);

  recalcPaddleWidth();
  paddle.x = (LOGICAL_WIDTH - paddle.width) / 2;
  paddle.lastFrameX = paddle.x;
  paddle.vx = 0;

  initBricksForStage(stageNum);
  spawnStageBalls();

  if (!isAnyModalOpen()) {
    gameLoop(lastTime);
  }
}

function resetFullGame() {
  totalRunCoins = 0;
  stage = 1;
  bricksBrokenCounter = 0;
  comboCount = 0;
  skillLevels = {};
  evoOwned = {};
  shieldCount = 0;
  shakeTimer = 0;
  shakeIntensity = 0;

  freeRerollsLeft = getPermLv('permReroll');
  activeFever = !!consumables.queuedFever;
  activeDrill = !!consumables.queuedDrill;
  consumables.queuedFever = false;
  consumables.queuedDrill = false;
  saveConsumables();

  recalcPaddleWidth();
  hideTooltip();
  updateLoadoutUI();

  document.getElementById('augment-screen').classList.remove('show');
  document.getElementById('game-over-screen').style.display = 'none';

  startStage(1);
}

document.getElementById('restart-game-over').addEventListener('click', () => {
  resetFullGame();
  SFX.gameStart();
});

// 초기 로드 시 타이틀 시작 메뉴부터 진입
checkAchievements(true);
showTitleScreen();