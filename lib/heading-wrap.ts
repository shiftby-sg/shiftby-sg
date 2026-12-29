import { Children, cloneElement, isValidElement, type ReactNode } from "react";

// Optional syllable breaks for long, capitalized editorial terms. Browsers
// often leave these words unhyphenated even when CSS hyphens is auto.
// Apply only to displayed headings and labels, never URLs, metadata or stored content.
const breaks = [
  "Unify-Plane", "Canon-Lens",
  "Au-thor-i-za-tion", "Con-tem-po-ra-ne-ous", "Con-se-quence",
  "Un-cer-tain-ty", "Re-vers-ibil-ity", "In-ves-ti-ga-tion",
  "Under-standing", "Or-gan-i-za-tion-al", "Ac-count-abil-ity",
  "En-ter-prise", "Spe-cial-ized", "Spe-cial-iza-tion",
  "Gov-er-nance", "Pre-serv-ing", "Pre-serves", "Pre-serve",
  "Dis-cre-tion", "Re-quires", "Bound-aries", "Down-stream",
  "Prop-a-ga-tion", "Re-trieval", "Ground-ing", "Ar-ti-facts",
  "Con-fi-dence", "Ob-ser-va-tion", "Trans-for-ma-tion",
  "In-ves-ti-ga-tions", "In-ves-ti-gat-ing", "Cor-rect-ed",
  "Au-thor-ize", "Re-as-sess-ment", "Es-tab-lish", "Know-ing",
  "Re-cov-ered", "Rec-om-men-da-tion", "Re-view-ers",
  "Re-spon-si-bil-ity", "Dis-put-ed", "Re-view-er",
  "Chal-lenge", "Re-li-ance", "In-ter-vene", "Plau-si-ble",
];
const words = new Map(breaks.map(word => [
  word.replaceAll("-", ""), word.replaceAll("-", "\u00ad"),
]));

export function wrapHeading(text: string): string {
  return text.replace(/[A-Za-z]+/g, word => words.get(word) ?? word);
}

export function wrapHeadingChildren(children: ReactNode): ReactNode {
  return Children.map(children, child => {
    if (typeof child === "string") return wrapHeading(child);
    if (isValidElement<{ children?: ReactNode }>(child)) {
      return cloneElement(child, {}, wrapHeadingChildren(child.props.children));
    }
    return child;
  });
}
