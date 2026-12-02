import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I survived on 1% all day, outlasted your to-do list and three alarms — if I die now, tell the group chat I died doing nothing, on purpose.";

const destinations = ["/output/entry.txt", "output/entry.txt"];

for (const path of destinations) {
  const slash = path.lastIndexOf("/");
  const folder = slash > 0 ? path.slice(0, slash) : ".";
  mkdirSync(folder, { recursive: true });
  writeFileSync(path, `${entry}\n`, "utf8");
}

console.log(entry);
console.log(`Saved ${destinations.length} copies of the last words (${entry.length} chars).`);

// Last Words at 1 Percent — make.fun entry, one line, 138 chars.
