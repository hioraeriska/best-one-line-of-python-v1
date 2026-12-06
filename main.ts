import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best One Line of Python — tournament winner (Best-of-15, judged by GLM-5.3):
// a duplicate-file finder. Sorting files by (size, sha256) puts identical
// contents adjacent, so itertools.groupby clusters the duplicates for free.
const LINE = "import pathlib,hashlib,itertools;f=sorted((p.stat().st_size,hashlib.sha256(p.read_bytes()).hexdigest(),str(p))for p in pathlib.Path('.').rglob('*')if p.is_file());print([[t[2]for t in g]for g in[list(g)for _,g in itertools.groupby(f,key=lambda t:t[:2])]if len(g)>1])";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
