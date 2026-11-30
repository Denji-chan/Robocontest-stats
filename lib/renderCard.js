const LEVELS = [
  { key: "easy",   label: "Oson",     color: "#10b981" },
  { key: "medium", label: "O'rtacha", color: "#f59e0b" },
  { key: "hard",   label: "Qiyin",    color: "#f43f5e" },
  { key: "expert", label: "Ekspert",  color: "#a78bfa" },
];

const THEMES = {
  dark:  { bg: "#0d1117", border: "#30363d", text: "#e6edf3", muted: "#8b949e", box: "#161b22" },
  light: { bg: "#ffffff", border: "#d0d7de", text: "#1f2328", muted: "#656d76", box: "#f6f8fa" },
};

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function renderCard(stats, themeName = "dark") {
  const t = THEMES[themeName] ?? THEMES.dark;
  const R = 62, C = 2 * Math.PI * R, GAP = 5;

  const num = (v) => Math.max(0, Number(v) || 0);
  const sumSolved = LEVELS.reduce((a, l) => a + num(stats[l.key].solved), 0);
  const sumTotal = LEVELS.reduce((a, l) => a + num(stats[l.key].total), 0) || 1;

  let offset = 0;
  const arcs = LEVELS.map((l) => {
    const solved = num(stats[l.key].solved);
    const total = num(stats[l.key].total);
    const len = Math.max((total / sumTotal) * C - GAP, 0);
    const fill = total ? len * Math.min(solved / total, 1) : 0;
    const common = `cx="100" cy="100" r="${R}" fill="none" stroke="${l.color}" stroke-width="10" transform="rotate(-90 100 100)"`;
    const track = `<circle ${common} stroke-opacity="0.2" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-offset}"/>`;
    const bar = fill > 0
      ? `<circle ${common} stroke-dasharray="${fill} ${C - fill}" stroke-dashoffset="${-offset}"/>`
      : "";
    offset += len + GAP;
    return track + bar;
  }).join("");

  const rows = LEVELS.map((l, i) => {
    const y = 14 + i * 46;
    return `
      <rect x="230" y="${y}" width="176" height="38" rx="8" fill="${t.box}"/>
      <circle cx="246" cy="${y + 19}" r="4" fill="${l.color}"/>
      <text x="258" y="${y + 24}" fill="${l.color}" font-size="13" font-weight="600">${esc(l.label)}</text>
      <text x="394" y="${y + 24}" fill="${t.text}" font-size="13" font-weight="700" text-anchor="end">${num(stats[l.key].solved)}<tspan fill="${t.muted}" font-weight="400">/${num(stats[l.key].total)}</tspan></text>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="204" viewBox="0 0 420 204" font-family="Segoe UI, Arial, sans-serif">
  <rect x="0.5" y="0.5" width="419" height="203" rx="12" fill="${t.bg}" stroke="${t.border}"/>
  <g transform="translate(0,2)">${arcs}</g>
  <text x="100" y="106" fill="${t.text}" font-size="30" font-weight="700" text-anchor="middle">${sumSolved}</text>
  <text x="100" y="128" fill="${t.muted}" font-size="12" text-anchor="middle">/ ${sumTotal} yechilgan</text>
  ${rows}
</svg>`;
}

export function renderError(message, themeName = "dark") {
  const t = THEMES[themeName] ?? THEMES.dark;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="80" font-family="Segoe UI, Arial, sans-serif">
  <rect x="0.5" y="0.5" width="419" height="79" rx="12" fill="${t.bg}" stroke="${t.border}"/>
  <text x="210" y="45" fill="#f43f5e" font-size="14" text-anchor="middle">${esc(message)}</text>
</svg>`;
}