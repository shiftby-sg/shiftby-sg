export type RouteDefinition = {
  href: string;
  label: string;
  status?: "live" | "preview";
  isAction?: boolean;
};

export const siteTitle = "ShiftBy";

export const siteTagline = "Execution changes. Understanding preserves confidence.";

export const siteDescription =
  "ShiftBy helps enterprises preserve, develop and apply organizational understanding through enterprise knowledge architecture, AI solution design and Governance by Design.";

export const primaryNavLinks: RouteDefinition[] = [
  { href: "/capabilities", label: "Capabilities", status: "live" },
  { href: "/services", label: "Services", status: "live" },
  { href: "/#governance", label: "Governance", status: "preview" },
  { href: "/#business-value", label: "Business Value", status: "preview" },
  { href: "/resources", label: "Insights", status: "live" },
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
  ...primaryNavLinks,
  contactCta
];
