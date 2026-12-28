import aliases from "./insight-slugs.json";
const map = aliases as Record<string,string>;
export function insightSlug(slug:string){return map[slug] ?? slug}
export function storedSlug(alias:string){return Object.keys(map).find(key=>map[key]===alias) ?? alias}
export function insightHref(slug:string){return `/insights/${insightSlug(slug)}`}
