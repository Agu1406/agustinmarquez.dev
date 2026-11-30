import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith("Intro.java") && p.includes(`${path.sep}teoria${path.sep}`)) out.push(p);
  }
  return out;
}

let n = 0;
for (const file of walk(root)) {
  const base = path.basename(file, ".java");
  if (!base.endsWith("Intro")) continue;
  const neu = base.replace(/Intro$/, "");
  const dest = path.join(path.dirname(file), `${neu}.java`);
  let txt = fs.readFileSync(file, "utf8");
  txt = txt.replaceAll(base, neu);
  txt = txt.replaceAll("https://www.agustinmarquez.dev", "https://agustinmarquez.dev");
  if (fs.existsSync(dest)) {
    // keep dest; delete Intro duplicate
    fs.unlinkSync(file);
    console.log("deleted duplicate", path.relative(root, file));
  } else {
    fs.writeFileSync(dest, txt);
    fs.unlinkSync(file);
    console.log("renamed", base, "->", neu);
  }
  n++;
}
console.log("done", n);
