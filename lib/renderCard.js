const LEVELS = [
  { key: "easy",   label: "Easy" },
  { key: "medium", label: "Medium" },
  { key: "hard",   label: "Hard" },
  { key: "expert", label: "Expert" },
];

const THEMES = {
  dark: {
    bg: "#0d1117", border: "#30363d", text: "#e6edf3", muted: "#8b949e",
    box: "#161b22", boxStroke: "none", error: "#f43f5e",
    levels: { easy: "#10b981", medium: "#f59e0b", hard: "#f43f5e", expert: "#a78bfa" },
    labelColored: true, trackOpacity: 0.2,
  },
  light: {
    bg: "#ffffff", border: "#d0d7de", text: "#1f2328", muted: "#656d76",
    box: "#f6f8fa", boxStroke: "none", error: "#f43f5e",
    levels: { easy: "#10b981", medium: "#f59e0b", hard: "#f43f5e", expert: "#a78bfa" },
    labelColored: true, trackOpacity: 0.2,
  },
  // Qora fon, oq matn, darajalar oq va kulrang
  denji: {
    bg: "#000000", border: "#262626", text: "#ffffff", muted: "#a3a3a3",
    box: "#0a0a0a", boxStroke: "#1f1f1f", error: "#ffffff",
    levels: { easy: "#ffffff", medium: "#c4c4c4", hard: "#8c8c8c", expert: "#5e5e5e" },
    labelColored: false, trackOpacity: 0.3,
  },
};

export const THEME_NAMES = Object.keys(THEMES);
export const resolveTheme = (name) => (THEMES[name] ? name : "dark");

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const shorten = (s, max = 22) => (s.length > max ? s.slice(0, max - 1) + "…" : s);

export function renderCard(stats, user = "", themeName = "dark") {
  const t = THEMES[resolveTheme(themeName)];
  const R = 62, C = 2 * Math.PI * R, GAP = 5;
  const CX = 100, CY = 132;

  const num = (v) => Math.max(0, Number(v) || 0);
  const sumSolved = LEVELS.reduce((a, l) => a + num(stats[l.key].solved), 0);
  const sumTotal = LEVELS.reduce((a, l) => a + num(stats[l.key].total), 0);
  const safeTotal = sumTotal || 1;

  let offset = 0;
  const arcs = LEVELS.map((l) => {
    const color = t.levels[l.key];
    const solved = num(stats[l.key].solved);
    const total = num(stats[l.key].total);
    const len = Math.max((total / safeTotal) * C - GAP, 0);
    const fill = total ? len * Math.min(solved / total, 1) : 0;
    const common = `cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${color}" stroke-width="10" transform="rotate(-90 ${CX} ${CY})"`;
    const track = `<circle ${common} stroke-opacity="${t.trackOpacity}" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-offset}"/>`;
    const bar = fill > 0
      ? `<circle ${common} stroke-dasharray="${fill} ${C - fill}" stroke-dashoffset="${-offset}"/>`
      : "";
    offset += len + GAP;
    return track + bar;
  }).join("");

  const rows = LEVELS.map((l, i) => {
    const y = 52 + i * 43;
    const color = t.levels[l.key];
    const labelFill = t.labelColored ? color : t.text;
    const stroke = t.boxStroke === "none" ? "" : ` stroke="${t.boxStroke}"`;
    return `
      <rect x="230.5" y="${y + 0.5}" width="175" height="36" rx="8" fill="${t.box}"${stroke}/>
      <circle cx="246" cy="${y + 18.5}" r="4" fill="${color}"/>
      <text x="258" y="${y + 23}" fill="${labelFill}" font-size="13" font-weight="600">${l.label}</text>
      <text x="394" y="${y + 23}" fill="${t.text}" font-size="13" font-weight="700" text-anchor="end">${num(stats[l.key].solved)}<tspan fill="${t.muted}" font-weight="400">/${num(stats[l.key].total)}</tspan></text>`;
  }).join("");

  const title = user ? `${esc(shorten(user))}’s Stats` : "RoboContest Stats";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="226" viewBox="0 0 420 226" font-family="Segoe UI, Arial, sans-serif">
  <rect x="0.5" y="0.5" width="419" height="225" rx="12" fill="${t.bg}" stroke="${t.border}"/>
  <text x="20" y="32" fill="${t.text}" font-size="16" font-weight="700">${title}</text>
  <text x="400" y="32" fill="${t.muted}" font-size="11" text-anchor="end">RoboContest</text>
  <g>${arcs}</g>
  <text x="${CX}" y="${CY + 2}" fill="${t.text}" font-size="30" font-weight="700" text-anchor="middle">${sumSolved}</text>
  <text x="${CX}" y="${CY + 22}" fill="${t.muted}" font-size="12" text-anchor="middle">/ ${sumTotal} Solved</text>
  ${rows}
</svg>`;
}

export function renderError(message, themeName = "dark") {
  const t = THEMES[resolveTheme(themeName)];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="80" font-family="Segoe UI, Arial, sans-serif">
  <rect x="0.5" y="0.5" width="419" height="79" rx="12" fill="${t.bg}" stroke="${t.border}"/>
  <text x="210" y="45" fill="${t.error}" font-size="14" text-anchor="middle">${esc(message)}</text>
</svg>`;
}