import fs from "fs";
import { fetchStats } from "./lib/fetchStats.js";
import { renderCard } from "./lib/renderCard.js";

const user = process.argv[2] || "webguru";
const stats = await fetchStats(user);
console.log(stats);
fs.writeFileSync("preview.svg", renderCard(stats, "dark"));