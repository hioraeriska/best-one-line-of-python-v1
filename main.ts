// Best One Line of Python — duplicate-file finder, one line.
// Sort by (size, sha256) so identical files sit together; groupby does the rest.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const ENTRY_LINE =
  "import pathlib,hashlib,itertools;f=sorted((p.stat().st_size,hashlib.sha256(p.read_bytes()).hexdigest(),str(p))for p in pathlib.Path('.').rglob('*')if p.is_file());print([[t[2]for t in g]for g in[list(g)for _,g in itertools.groupby(f,key=lambda t:t[:2])]if len(g)>1])";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function writeEntry(text: string): string {
  const folder = outputDirectory();
  mkdirSync(folder, { recursive: true });
  const target = resolve(folder, "entry.txt");
  writeFileSync(target, text + "\n", "utf8");
  return target;
}

const written = writeEntry(ENTRY_LINE);
const back = readFileSync(written, "utf8");
if (back !== ENTRY_LINE + "\n") {
  throw new Error("entry.txt round-trip mismatch");
}
