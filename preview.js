import fs from "fs";
import { renderCard } from "./lib/renderCard.js";

const stats = {
  easy:   { solved: 92, total: 798 },
  medium: { solved: 41, total: 441 },
  hard:   { solved: 16, total: 205 },
  expert: { solved: 5,  total: 78 },
};
fs.writeFileSync("preview.svg", renderCard(stats, "dark"));