import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

// Count the same nonblank source lines once, regardless of how many targets use them.
function lines(dir) {
  return readdirSync(dir, {recursive: true})
    .filter(file => /\.(tsx?|css)$/.test(file))
    .reduce((sum, file) => sum + readFileSync(join(dir, file), "utf8")
      .split(/\r?\n/).filter(line => line.trim()).length, 0);
}

for (const [name, title] of [["timeline", "X-Clone"], ["moments", "Instagram-Clone"]]) {
  const web = lines(name + "/web");
  const app = lines(name + "/app");
  const total = app + web;
  console.log(title, app, "of", total, "nonblank lines in shared app files", (100 * app / total).toFixed(1) + "%");
}
