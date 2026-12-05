// Lightweight syntax smoke test: run with Node.js using "npm run check".
const fs = require("node:fs");
const source = fs.readFileSync("game.js", "utf8");
const required = ["function move", "function completeLevel", "function fail", "function shiftWalls", "requestAnimationFrame"];
for (const marker of required) {
  if (!source.includes(marker)) throw new Error("Missing game feature: " + marker);
}
console.log("Teleport Grid smoke checks passed.");