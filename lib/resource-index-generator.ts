import { loadResourcesFromDirectory, toResourceSummary, type ResourceSummary } from "./resources";

export function buildResourceIndex(directory: string): ResourceSummary[] {
  return loadResourcesFromDirectory(directory).map(toResourceSummary);
}
