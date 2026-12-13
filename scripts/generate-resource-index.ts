import fs from "node:fs";
import path from "node:path";

import { buildResourceIndex } from "../lib/resource-index-generator";

const root = process.cwd();
const outputDirectory = path.join(root, ".generated");
const outputFile = path.join(outputDirectory, "resources-index.json");
const summaries = buildResourceIndex(path.join(root, "content", "resources"));

fs.mkdirSync(outputDirectory, { recursive: true });
const temporaryFile = `${outputFile}.${process.pid}.tmp`;
fs.writeFileSync(temporaryFile, `${JSON.stringify(summaries, null, 2)}\n`);
fs.renameSync(temporaryFile, outputFile);
console.log(`Indexed ${summaries.length} Articles`);
