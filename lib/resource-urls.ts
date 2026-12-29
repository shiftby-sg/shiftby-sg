import type { ResourceFilters } from "./resource-taxonomy";

export function resourcesHref(filters: ResourceFilters, page = 1, q = "", sources = false): string {
  const query = new URLSearchParams();
  if (filters.category) query.set("category", filters.category);
  if (filters.enterprise) query.set("enterprise", filters.enterprise);
  if (filters.topic) query.set("topic", filters.topic);
  if (q.trim()) query.set("q", q.trim());
  if (sources) query.set("sources", "1");
  if (page > 1) query.set("page", String(page));
  return query.size ? `/insights?${query.toString()}` : "/insights";
}
