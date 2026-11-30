import * as cheerio from "cheerio";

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

  const res = await fetch(`https://robocontest.uz/profile/${encodeURIComponent(user)}`, {
    headers: { "User-Agent": "robocontest-stats (github.com/SIZNING_NOM/robocontest-stats)" },
  });
  if (res.status === 404) throw new Error("Foydalanuvchi topilmadi");
  if (!res.ok) throw new Error("RoboContest javob bermadi");

  const $ = cheerio.load(await res.text());

  // ⚠️ TODO: selektorlarni sayt HTML'iga qarab yozing
  // Masalan "92 / 798" ko'rinishidagi matnni ajratib olish:
  const parse = (selector) => {
    const [solved, total] = $(selector).first().text().split("/").map((s) => parseInt(s, 10));
    return { solved: solved || 0, total: total || 0 };
  };

  return {
    easy:   parse(".SELEKTOR-OSON"),
    medium: parse(".SELEKTOR-ORTACHA"),
    hard:   parse(".SELEKTOR-QIYIN"),
    expert: parse(".SELEKTOR-EKSPERT"),
  };
}