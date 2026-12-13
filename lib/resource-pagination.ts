import type { ResourceSummary } from "./resources";

export const RESOURCE_PAGE_SIZE = process.env.SHIFTBY_TEST_PAGE_SIZE ? Number(process.env.SHIFTBY_TEST_PAGE_SIZE) : 12;

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function dateParts(value: string): [number, number, number] {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split("-").map(Number);
    return [year, month, day];
  }
  const [month, year] = value.split(" ");
  return [Number(year), months.indexOf(month) + 1, 0];
}

export function newestFirst(articles: ResourceSummary[]): ResourceSummary[] {
  return [...articles].sort((a, b) => {
    const left = dateParts(a.publishDate);
    const right = dateParts(b.publishDate);
    for (let index = 0; index < 3; index++) {
      if (left[index] !== right[index]) return right[index] - left[index];
    }
    return a.order - b.order || a.slug.localeCompare(b.slug);
  });
}

export function parseResourcePage(value: string | string[] | undefined, totalPages: number): number | null {
  if (value === undefined) return 1;
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) return null;
  const page = Number(value);
  return Number.isSafeInteger(page) && page <= totalPages ? page : null;
}

export function paginateResources(articles: ResourceSummary[], page: number) {
  const total = articles.length;
  const totalPages = Math.max(1, Math.ceil(total / RESOURCE_PAGE_SIZE));
  const start = total === 0 ? 0 : (page - 1) * RESOURCE_PAGE_SIZE + 1;
  const end = Math.min(page * RESOURCE_PAGE_SIZE, total);
  return { items: articles.slice(start === 0 ? 0 : start - 1, end), total, totalPages, start, end };
}

export function pageNumbers(current: number, totalPages: number): (number | "ellipsis")[] {
  const numbers = [...new Set([1, totalPages, current - 1, current, current + 1])]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);
  const result: (number | "ellipsis")[] = [];
  for (const page of numbers) {
    if (result.length && page - Number(result[result.length - 1]) > 1) result.push("ellipsis");
    result.push(page);
  }
  return result;
}
