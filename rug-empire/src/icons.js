// Hand-drawn SVG icon set (24×24, stroke = currentColor, gold accents) matching the 3D tool models.
// Emoji look different on every phone; these keep the toolbar, side buttons and tabs consistent.
const G = 'var(--icon-accent, #f3c64f)';
const P = {
  // tools
  beater: `<path d="M20 20 13.5 13.5"/><path d="M13.5 13.5c-1.6-2.4-5.6-1.4-6.4-4.3C6.4 6.6 9.3 3.6 11.9 4.3c2.9.8 1.9 4.8 4.3 6.4 2.4 1.6 3.8 3.9 1.7 5.2"/><path d="M11 8.3c.9-.6 2-.2 2.3.8.3 1-.6 2-1.6 1.8" stroke="${G}"/>`,
  vacuum: `<path d="M19 3 9.5 15"/><rect x="3" y="15" width="11" height="4" rx="1.6"/><circle cx="5.5" cy="20.2" r="1" fill="${G}" stroke="none"/><circle cx="11.5" cy="20.2" r="1" fill="${G}" stroke="none"/><path d="M19 3c2 1.5 2 3 .5 4.5"/>`,
  bucket: `<path d="M5 8h12l-1.5 11a1.5 1.5 0 0 1-1.5 1.3H8a1.5 1.5 0 0 1-1.5-1.3Z"/><path d="M5 8a6 4.5 0 0 1 12 0" /><path d="M6.5 12h9" opacity=".55"/><path d="M19.5 10.5c1 1.4 1.5 2.4 1.5 3.2a1.5 1.5 0 0 1-3 0c0-.8.5-1.8 1.5-3.2Z" fill="${G}" stroke="none"/>`,
  hose: `<path d="M3 21c3-1 3-5 6-6"/><path d="M9 15h3l1-4h6v3h-4l-1 4"/><path d="M13 11V9.5h5V11"/><path d="M20.5 7.5 22 6M20.5 10H22.5M20.5 12.5 22 14" stroke="${G}"/>`,
  washer: `<path d="M4 20 8 13"/><path d="M8 13l1.5-3.5h3L11 13Z"/><path d="M11 11.5 19 4"/><path d="M19 4l1.5 4.5M19 4l3.5 2" stroke="${G}"/><path d="M19 4l2.8 3.6" stroke="${G}"/>`,
  chem: `<path d="M9 9h5v1.5l1.5 2v7.5a1 1 0 0 1-1 1H8.5a1 1 0 0 1-1-1v-7.5l1.5-2Z"/><path d="M9 9V6.5h6.5L18 8.5h-3"/><rect x="9" y="13.5" width="5" height="3.5" rx=".6" fill="${G}" stroke="none"/><path d="M20 6.5h.01M21.5 8.5h.01M20.5 10.5h.01" stroke-width="2.4"/>`,
  brush: `<path d="M3 15h13.5c2.3 0 4.2-1.2 4.5-3.2H5.5A2.5 2.5 0 0 0 3 14.3Z"/><path d="M7.5 11.8c.3-2.6 1.8-4 4-4h3c1.6 0 2.6 1.4 2.6 4"/><path d="M5 15v4M8 15v4.5M11 15v4.5M14 15v4M17 15v3.2" stroke="${G}"/>`,
  softbrush: `<ellipse cx="12" cy="12.5" rx="8.5" ry="3"/><path d="M6.5 10.2c1.5-4.3 9.5-4.3 11 0"/><path d="M5 15.5v3.5M8 15.8v3.7M11 16v3.7M14 16v3.7M17 15.7v3.5M19.5 15v3" stroke="${G}"/>`,
  rotary: `<path d="M13 14 19 3"/><path d="M17 3h4"/><path d="M8.5 9.5h5v4h-5Z"/><ellipse cx="11" cy="17" rx="8" ry="2.6"/><path d="M3 17v1.2c0 1.5 3.6 2.7 8 2.7s8-1.2 8-2.7V17" stroke="${G}"/>`,
  squeegee: `<path d="M18 3 12 15"/><path d="M4 15.5h16"/><path d="M5 18h14" stroke="${G}" stroke-width="2.2"/><path d="M6 21.5h.01M10 21.5h.01M14 21.5h.01M18 21.5h.01" stroke-width="2.4" opacity=".8"/>`,
  wetvac: `<path d="M19 3 9.5 15"/><rect x="3" y="15" width="12" height="4.2" rx="1.4"/><rect x="5.5" y="16.2" width="6" height="1.8" rx=".6" fill="${G}" stroke="none"/><path d="M17.5 12.5c.8 1.1 1.2 1.9 1.2 2.5a1.2 1.2 0 0 1-2.4 0c0-.6.4-1.4 1.2-2.5Z"/>`,
  comb: `<path d="M18 3 12 13"/><rect x="3.5" y="13" width="17" height="3" rx="1.2"/><path d="M5 16v4M7.5 16v4M10 16v4M12.5 16v4M15 16v4M17.5 16v4M20 16v3.5" stroke="${G}"/>`,
  // side buttons
  dirt: `<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/><path d="M8 9.5h.01M11.5 8h.01M10 12.5h.01M13 11.5h.01" stroke="${G}" stroke-width="2.4"/>`,
  wet: `<path d="M12 3.5c3.2 4.4 5.5 7.6 5.5 10.6a5.5 5.5 0 0 1-11 0c0-3 2.3-6.2 5.5-10.6Z"/><path d="M9.3 14.5a2.8 2.8 0 0 0 2.7 2.7" stroke="${G}"/>`,
  soap: `<circle cx="9" cy="14" r="5"/><circle cx="16.5" cy="8.5" r="3.2"/><circle cx="18" cy="16.5" r="1.8"/><path d="M6.8 12.2a2.6 2.6 0 0 1 2.2-1.1" stroke="${G}"/>`,
  camera: `<path d="M3 8.5a2 2 0 0 1 2-2h2l1.5-2h7L17 6.5h2a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><circle cx="12" cy="13" r="3.6"/><path d="M17.5 9.5h.01" stroke="${G}" stroke-width="2.4"/>`,
  coach: `<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.2.9 2V16h5.4v-.2c0-.8.3-1.5.9-2A6 6 0 0 0 12 3Z"/><path d="M12 6.5a3 3 0 0 1 3 3" stroke="${G}"/>`,
  // hub tabs
  orders: `<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9Z" fill="${G}" stroke="none"/><path d="M8.5 11h7M8.5 14.5h7M8.5 18h4"/>`,
  shop: `<path d="M3 4h2.5l2.2 10.5h10.5L20.5 7H7"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/><path d="M10 10.5h8" stroke="${G}"/>`,
  market: `<path d="M4 7.5C4 5.6 5.6 4 7.5 4H20v12H7.5A3.5 3.5 0 0 0 4 19.5Z"/><circle cx="7.5" cy="19.5" r="3.5" fill="${G}" stroke="none" opacity=".9"/><circle cx="7.5" cy="19.5" r="1.2"/><path d="M9 8h8M9 11h8"/>`,
  business: `<path d="M4 10v10h16V10"/><path d="M3 10 5 4h14l2 6c0 1.4-1.2 2.4-2.5 2.4S16 11.4 16 10c0 1.4-1.2 2.4-2.5 2.4S11 11.4 11 10c0 1.4-1.2 2.4-2.5 2.4S6 11.4 6 10c0 1.4-1.2 2.4-2.5 2.4"/><path d="M10 20v-5h4v5" stroke="${G}"/>`,
};
export function icon(name, cls = 'ic') {
  const el = document.createElement('span'); el.className = cls;
  el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.brush}</svg>`;
  return el;
}
export const hasIcon = (name) => name in P;
