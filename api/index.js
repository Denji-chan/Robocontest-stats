import { fetchStats } from "../lib/fetchStats.js";
import { renderCard, renderError } from "../lib/renderCard.js";

export default async function handler(req, res) {
  const user = String(req.query.user ?? "");
  const theme = req.query.theme === "light" ? "light" : "dark";

  res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");

  if (!/^[A-Za-z0-9_.-]{1,40}$/.test(user)) {
    res.setHeader("Cache-Control", "public, max-age=300");
    return res.status(200).send(renderError("Invalid username", theme));
  }

  try {
    const stats = await fetchStats(user);
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).send(renderCard(stats, user, theme));
  } catch (e) {
    res.setHeader("Cache-Control", "public, max-age=300");
    res.status(200).send(renderError(e.message, theme));
  }
}