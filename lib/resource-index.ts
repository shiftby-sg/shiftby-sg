import fs from "node:fs";
import path from "node:path";

import index from "../.generated/resources-index.json";

import { buildResourceIndex } from "./resource-index-generator";
import type { ResourceSummary } from "./resources";

let developmentIndex: { signature: string; summaries: ResourceSummary[] } | undefined;

export function getResourceSummaries(): ResourceSummary[] {
  const fixtureDirectory = process.env.SHIFTBY_TEST_RESOURCES_DIRECTORY;
  if (fixtureDirectory) return buildResourceIndex(fixtureDirectory);
  if (process.env.NODE_ENV === "development") {
    const directory = path.join(process.cwd(), "content", "resources");
    const signature = fs.readdirSync(directory).filter((file) => file.endsWith(".md")).sort()
      .map((file) => {
        const stat = fs.statSync(path.join(directory, file));
        return `${file}:${stat.mtimeMs}:${stat.size}`;
      }).join("|");
    if (!developmentIndex || developmentIndex.signature !== signature) {
      developmentIndex = { signature, summaries: buildResourceIndex(directory) };
    }
    return developmentIndex.summaries;
  }
  return index as ResourceSummary[];
}
