import { isIP } from "node:net";

/** Syntax gate for a canonical public source link; editorial review still owns disclosure and reachability. */
export function isPublicSourceURL(value: string): boolean {
  let url: URL;
  try { url = new URL(value); }
  catch { return false; }
  const host = url.hostname.toLowerCase().replace(/\.$/, "");
  const blockedSuffixes = ["localhost", "local", "internal", "test", "invalid", "example"];
  return ["http:", "https:"].includes(url.protocol) &&
    !url.username && !url.password && !url.search && !url.hash &&
    !isIP(host.replace(/^\[|\]$/g, "")) && host.includes(".") &&
    !blockedSuffixes.some((suffix) => host === suffix || host.endsWith(`.${suffix}`));
}
