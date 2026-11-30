import * as cheerio from "cheerio";

const KEYS = ["easy", "medium", "hard", "expert"];

export async function fetchStats(user) {
  // Sinash uchun: ?user=demo
  if (user === "demo") {
    return {
      easy:   { solved: 92, total: 798 },
      medium: { solved: 41, total: 441 },
      hard:   { solved: 16, total: 205 },
      expert: { solved: 5,  total: 78 },
    };
  }

  const res = await fetch(
    `https://robocontest.uz/profile/${encodeURIComponent(user)}`,
    { headers: { "User-Agent": "robocontest-stats (github.com/SIZNING_NOM/robocontest-stats)" } }
  );

  if (res.status === 404) throw new Error("Foydalanuvchi topilmadi");
  if (!res.ok) throw new Error(`RoboContest javob bermadi (${res.status})`);

  const html = await res.text();
  const $ = cheerio.load(html);
  const raw = $('script[data-page="robo-app"]').first().text();
  if (!raw) throw new Error("Sahifa tuzilishi o'zgargan");

  let page;
  try {
    page = JSON.parse(raw);
  } catch {
    throw new Error("Ma'lumotni o'qib bo'lmadi");
  }

  const list = page?.props?.stats?.difficultyBreakdown;
  if (!Array.isArray(list)) throw new Error("Statistika topilmadi");

  const stats = {};
  for (const key of KEYS) {
    const row = list.find((r) => r.difficulty === key);
    stats[key] = {
      solved: Number(row?.solved) || 0,
      total: Number(row?.total) || 0,
    };
  }
  return stats;
}