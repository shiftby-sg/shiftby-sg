import fs from "node:fs";
import path from "node:path";

import type { PublicArticleLineage } from "./public-article-lineage";
import { isPublicSourceURL } from "./public-source-url";

type JsonObject = Record<string, unknown>;

function object(value: unknown, location: string, keys: string[]): JsonObject {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${location} must be an object`);
  }
  const result = value as JsonObject;
  const extra = Object.keys(result).find((key) => !keys.includes(key));
  if (extra) throw new Error(`${location} contains unsupported public field ${extra}`);
  return result;
}

function text(value: unknown, location: string): string {
  if (typeof value !== "string" || !value.trim() || value !== value.trim()) {
    throw new Error(`${location} must be a non-empty trimmed string`);
  }
  return value;
}

function list(value: unknown, location: string): unknown[] {
  if (!Array.isArray(value)) throw new Error(`${location} must be a list`);
  return value;
}

function ids(value: unknown, location: string, required = false): string[] {
  const result = list(value, location).map((item, index) => text(item, `${location}[${index}]`));
  if (required && !result.length) throw new Error(`${location} must not be empty`);
  if (new Set(result).size !== result.length) throw new Error(`${location} contains a duplicate ID`);
  return result;
}

function publicURL(value: unknown, location: string): string {
  const urlString = text(value, location);
  if (!isPublicSourceURL(urlString)) throw new Error(`${location} must be a canonical public http or https URL`);
  return urlString;
}

export function loadArticleLineage(
  directory: string,
  slug: string,
  article: {
    id?: string; version?: string; title: string; contentDigest?: string;
    sourceID?: string; systemID?: string; systemName?: string; webURL?: string;
  }
): PublicArticleLineage | undefined {
  const file = path.join(directory, `${slug}.lineage.json`);
  if (!fs.existsSync(file)) return undefined;
  let raw: unknown;
  try { raw = JSON.parse(fs.readFileSync(file, "utf8")); }
  catch { throw new Error(`${file}: invalid Article lineage JSON`); }

  try {
    const root = object(raw, "lineage", ["schemaVersion", "article", "system", "source", "capabilityIDs", "capabilityNames", "cluster", "relationships", "passages"]);
    if (root.schemaVersion !== "shiftby-public-article-lineage-v1") {
      throw new Error("lineage.schemaVersion must be shiftby-public-article-lineage-v1");
    }

    const articleValue = object(root.article, "lineage.article", ["id", "version", "slug", "title", "contentDigest"]);
    const identity = {
      id: text(articleValue.id, "lineage.article.id"),
      version: text(articleValue.version, "lineage.article.version"),
      slug: text(articleValue.slug, "lineage.article.slug"),
      title: text(articleValue.title, "lineage.article.title"),
      contentDigest: text(articleValue.contentDigest, "lineage.article.contentDigest")
    };
    if (!/^[a-f0-9]{64}$/.test(identity.contentDigest) || identity.id !== article.id ||
        identity.version !== article.version || identity.slug !== slug ||
        identity.title !== article.title || identity.contentDigest !== article.contentDigest) {
      throw new Error("lineage Article identity does not match Markdown frontmatter and body");
    }

    const systemValue = object(root.system, "lineage.system", ["id", "name"]);
    const system = {
      id: text(systemValue.id, "lineage.system.id"),
      name: text(systemValue.name, "lineage.system.name")
    };
    const sourceValue = object(root.source, "lineage.source", ["id", "name", "systemID", "webURL"]);
    const source = {
      id: text(sourceValue.id, "lineage.source.id"),
      name: text(sourceValue.name, "lineage.source.name"),
      systemID: text(sourceValue.systemID, "lineage.source.systemID"),
      webURL: publicURL(sourceValue.webURL, "lineage.source.webURL")
    };
    if (system.id !== article.systemID || system.name !== article.systemName ||
        source.id !== article.sourceID || source.systemID !== system.id || source.webURL !== article.webURL) {
      throw new Error("lineage source identity does not match Markdown frontmatter");
    }

    const capabilityIDs = ids(root.capabilityIDs, "lineage.capabilityIDs", true);
    const capabilityNames = root.capabilityNames === undefined ? undefined : list(root.capabilityNames, "lineage.capabilityNames").map((value, index) => {
      const location = `lineage.capabilityNames[${index}]`;
      const item = object(value, location, ["id", "name"]);
      return { id: text(item.id, `${location}.id`), name: text(item.name, `${location}.name`) };
    });
    if (capabilityNames && (capabilityNames.length !== capabilityIDs.length ||
        new Set(capabilityNames.map((item) => item.id)).size !== capabilityNames.length ||
        capabilityNames.some((item) => !capabilityIDs.includes(item.id)))) {
      throw new Error("lineage capability names must match capability IDs exactly");
    }
    const clusterValue = object(root.cluster, "lineage.cluster", ["id"]);
    const cluster = { id: text(clusterValue.id, "lineage.cluster.id") };

    const relationships = list(root.relationships, "lineage.relationships").map((value, index) => {
      const location = `lineage.relationships[${index}]`;
      const item = object(value, location, ["id", "fromObjectID", "predicate", "toObjectID"]);
      return {
        id: text(item.id, `${location}.id`),
        fromObjectID: text(item.fromObjectID, `${location}.fromObjectID`),
        predicate: text(item.predicate, `${location}.predicate`),
        toObjectID: text(item.toObjectID, `${location}.toObjectID`)
      };
    });
    if (!relationships.length) throw new Error("lineage.relationships must include a directed relationship");
    if (new Set(relationships.map((item) => item.id)).size !== relationships.length) {
      throw new Error("lineage relationships contain duplicate IDs");
    }
    // A public relationship must be relevant to a named capability. The private
    // cluster membership is reviewed upstream and is intentionally not exported.
    const neighbors = new Map<string, Set<string>>();
    for (const item of relationships) {
      if (!neighbors.has(item.fromObjectID)) neighbors.set(item.fromObjectID, new Set());
      if (!neighbors.has(item.toObjectID)) neighbors.set(item.toObjectID, new Set());
      neighbors.get(item.fromObjectID)!.add(item.toObjectID);
      neighbors.get(item.toObjectID)!.add(item.fromObjectID);
    }
    if (capabilityIDs.some((id) => !neighbors.has(id))) {
      throw new Error("lineage capability ID has no listed relationship");
    }
    const connected = new Set(capabilityIDs);
    const queue = [...capabilityIDs];
    for (let index = 0; index < queue.length; index++) {
      for (const neighbor of neighbors.get(queue[index]) ?? []) {
        if (!connected.has(neighbor)) {
          connected.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    if (relationships.some((item) => !connected.has(item.fromObjectID) || !connected.has(item.toObjectID))) {
      throw new Error("lineage relationship is disconnected from the named capabilities");
    }

    const passages = list(root.passages, "lineage.passages").map((value, index) => {
      const location = `lineage.passages[${index}]`;
      const item = object(value, location, ["id", "sourceID", "objectID", "excerpt"]);
      const excerpt = item.excerpt === undefined ? undefined : text(item.excerpt, `${location}.excerpt`);
      if (excerpt && (excerpt.length > 240 || /[\r\n]/.test(excerpt))) {
        throw new Error(`${location}.excerpt must be a short single-line source quotation`);
      }
      return { id: text(item.id, `${location}.id`), sourceID: text(item.sourceID, `${location}.sourceID`),
        ...(item.objectID === undefined ? {} : { objectID: text(item.objectID, `${location}.objectID`) }),
        ...(excerpt === undefined ? {} : { excerpt }) };
    });
    if (!passages.length || new Set(passages.map((item) => item.id)).size !== passages.length ||
        passages.some((item) => item.sourceID !== source.id)) {
      throw new Error("lineage passages must be unique and belong to the source");
    }
    if (passages.some((item) => item.objectID &&
        (!connected.has(item.objectID) || capabilityIDs.includes(item.objectID)))) {
      throw new Error("lineage passage object ID must be a connected non-capability relationship endpoint");
    }
    if (passages.some((item) => item.objectID) &&
        (passages.length !== 1 || !passages[0].objectID)) {
      throw new Error("lineage object-linked public extract must contain only its primary passage");
    }

    return {
      schemaVersion: "shiftby-public-article-lineage-v1",
      article: identity, system, source, capabilityIDs, capabilityNames, cluster, relationships, passages
    };
  } catch (error) {
    throw new Error(`${file}: ${error instanceof Error ? error.message : String(error)}`);
  }
}
