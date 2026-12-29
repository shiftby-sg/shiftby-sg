import fs from "node:fs";
import path from "node:path";

import type { ResourceSummary } from "./resources";

export interface TaxonomyLabel { ref: string; label: string }
export interface SemanticTaxonomyLabel extends TaxonomyLabel { typeRef: string; type: string }
export interface ResourceTaxonomy {
  version: string;
  labelTaxonomyVersion: string;
  editorialCategoryVersion: string;
  editorialCategories: TaxonomyLabel[];
  semanticLabels: SemanticTaxonomyLabel[];
  aiTopicLabels: TaxonomyLabel[];
}
export interface ResourceFilters { category?: string; enterprise?: string; topic?: string }
type FilterableResource = Pick<ResourceSummary, "categoryRef" | "semanticPath" | "aiTopics">;

const cataloguePath = process.env.SHIFTBY_TEST_TAXONOMY_FILE ??
  path.join(process.cwd(), "content", "taxonomy", "article-labels.json");

function nonempty(value: unknown, field: string): string {
  if (typeof value !== "string" || !value.trim()) throw new Error(`Article taxonomy: ${field} must be a non-empty string`);
  return value.trim();
}

function labels(value: unknown, field: string, semantic = false): SemanticTaxonomyLabel[] | TaxonomyLabel[] {
  if (!Array.isArray(value)) throw new Error(`Article taxonomy: ${field} must be a list`);
  const seen = new Set<string>();
  return value.map((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new Error(`Article taxonomy: ${field}[${index}] must be an object`);
    }
    const row = item as Record<string, unknown>;
    const ref = nonempty(row.ref, `${field}[${index}].ref`);
    if (seen.has(ref)) throw new Error(`Article taxonomy: duplicate ${field} ref ${ref}`);
    seen.add(ref);
    return {
      ref,
      label: nonempty(row.label, `${field}[${index}].label`),
      ...(semantic ? {
        typeRef: nonempty(row.typeRef, `${field}[${index}].typeRef`),
        type: nonempty(row.type, `${field}[${index}].type`)
      } : {})
    };
  });
}

export function loadResourceTaxonomyFromFile(file: string): ResourceTaxonomy | null {
  if (!fs.existsSync(file)) return null;
  const data: unknown = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Article taxonomy must be an object");
  const source = data as Record<string, unknown>;
  return {
    version: nonempty(source.version, "version"),
    labelTaxonomyVersion: nonempty(source.labelTaxonomyVersion, "labelTaxonomyVersion"),
    editorialCategoryVersion: nonempty(source.editorialCategoryVersion, "editorialCategoryVersion"),
    editorialCategories: labels(source.editorialCategories, "editorialCategories") as TaxonomyLabel[],
    semanticLabels: labels(source.semanticLabels, "semanticLabels", true) as SemanticTaxonomyLabel[],
    aiTopicLabels: labels(source.aiTopicLabels, "aiTopicLabels") as TaxonomyLabel[]
  };
}

export function getResourceTaxonomy(): ResourceTaxonomy | null {
  return loadResourceTaxonomyFromFile(cataloguePath);
}

export function availableFilters(articles: FilterableResource[], catalogue: ResourceTaxonomy | null) {
  if (!catalogue) return { categories: [], enterprise: [], topics: [] };
  const categoryRefs = new Set(articles.map((article) => article.categoryRef));
  const enterpriseRefs = new Set(articles.flatMap((article) => article.semanticPath.map((node) => node.labelRef)));
  const topicRefs = new Set(articles.flatMap((article) => article.aiTopics.map((topic) => topic.labelRef)));
  return {
    categories: catalogue.editorialCategories.filter((item) => categoryRefs.has(item.ref)),
    enterprise: catalogue.semanticLabels.filter((item) => enterpriseRefs.has(item.ref)),
    topics: catalogue.aiTopicLabels.filter((item) => topicRefs.has(item.ref))
  };
}

export function filterResources<T extends FilterableResource>(articles: T[], filters: ResourceFilters): T[] {
  return articles.filter((article) =>
    (!filters.category || article.categoryRef === filters.category) &&
    (!filters.enterprise || article.semanticPath.some((node) => node.labelRef === filters.enterprise)) &&
    (!filters.topic || article.aiTopics.some((topic) => topic.labelRef === filters.topic))
  );
}
