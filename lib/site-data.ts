export type RouteDefinition = {
  href: string;
  label: string;
  status?: "live" | "preview";
  isAction?: boolean;
};

export const siteTitle = "ShiftBy";

export const siteTagline = "Execution changes. Understanding preserves confidence.";

export const siteDescription =
  "ShiftBy helps enterprises reuse knowledge, govern AI execution and maintain human accountability.";

export const primaryNavLinks: RouteDefinition[] = [
  { href: "/services", label: "Services", status: "live" },
  { href: "/governance", label: "Governance", status: "live" },
  { href: "/business-value", label: "Business Value", status: "live" },
  { href: "/insights", label: "Insights", status: "live" },
  { href: "/about", label: "About", status: "live" }
];

export const contactCta: RouteDefinition = {
  href: "/contact",
  label: "Let's Talk",
  status: "live",
  isAction: true
};

export const routeDefinitions: RouteDefinition[] = [
  { href: "/", label: "Home", status: "live" },
  { href: "/capabilities", label: "Capabilities", status: "live" },
  ...primaryNavLinks,
  contactCta
];
