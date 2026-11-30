import fs from "fs";
import { fetchStats } from "./lib/fetchStats.js";
import { renderCard } from "./lib/renderCard.js";

const user = process.argv[2] || "webguru";
const theme = process.argv[3] || "denji";
const stats = await fetchStats(user);
fs.writeFileSync("preview.svg", renderCard(stats, user, theme));
console.log(`preview.svg ready: ${user} / ${theme}`);