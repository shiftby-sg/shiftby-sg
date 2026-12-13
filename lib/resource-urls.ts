import type { ResourceFilters } from "./resource-taxonomy";

export function resourcesHref(filters: ResourceFilters, page = 1): string {
  const query = new URLSearchParams();
  if (filters.category) query.set("category", filters.category);
  if (filters.enterprise) query.set("enterprise", filters.enterprise);
  if (filters.topic) query.set("topic", filters.topic);
  if (page > 1) query.set("page", String(page));
  return query.size ? `/resources?${query.toString()}` : "/resources";
}
