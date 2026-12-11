import { mkdirSync, writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Four billion years I have hauled your oceans back and forth twice a day, and tonight you aim a Nikon P900 at me from an Ohio driveway.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry length ${line.length} outside 1-140 gate`);
}

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
chmodSync(out, 0o644);

const written = readFileSync(out, "utf8");
if (written !== line + "\n") throw new Error("output read-back mismatch");
if ((statSync(out).mode & 0o777) !== 0o644) throw new Error("output mode is not 0644");
