import path from "node:path";

import { loadResourcesFromDirectory } from "../lib/resources";

const directory = process.env.SHIFTBY_TEST_RESOURCES_DIRECTORY ?? path.join(process.cwd(), "content", "resources");
const slug = process.argv[2];
const articles = loadResourcesFromDirectory(directory);
if (slug && !articles.some((article) => article.slug === slug && article.lineage)) {
  throw new Error(`${slug}: no Article with a valid public lineage companion`);
}
console.log(`Validated ${articles.length} Articles${slug ? `, including ${slug} lineage` : ""}`);
