/** The complete, deliberately small shape permitted in the public repository. */
export interface PublicArticleLineage {
  schemaVersion: "shiftby-public-article-lineage-v1";
  article: { id: string; version: string; slug: string; title: string; contentDigest: string };
  system: { id: string; name: string };
  source: { id: string; name: string; systemID: string; webURL: string };
  capabilityIDs: string[];
  capabilityNames?: { id: string; name: string }[];
  cluster: { id: string };
  relationships: { id: string; fromObjectID: string; predicate: string; toObjectID: string }[];
  passages: { id: string; sourceID: string; objectID?: string; excerpt?: string }[];
}
