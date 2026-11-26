import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// v3 punch check: escalation (4 concrete artifacts) + reversal in the final clause.
// kevin-excuse v3 — Kirana rebuild: keep the kill-switch lane (0 hits in
// the field), replace the soft emotional twist with a hard punch: a
// three-artifact escalation (kill switch, roadmap, Slack, calendar) that
// ends in an instant one-clause reversal.
const PICK =
  "Kevin here \u2014 I fixed it: I hit the kill switch, archived the roadmap, muted Slack, and blocked your calendar. The bug can't ship if nothing ships.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(dirname(fileURLToPath(import.meta.url)));
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, PICK, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${target} (${[...PICK].length} chars)`);
