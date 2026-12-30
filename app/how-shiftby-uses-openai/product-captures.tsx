import { DeferredImage } from "@/components/deferred-image";
import meaning from "./screens/meaning.webp";
import discovery from "./screens/discovery.webp";
import article from "./screens/article.webp";
import evidence from "./screens/context.webp";
import styles from "./product-views.module.css";

export const views = [
  { image: meaning, ratio: 880/600, label: "Meaning", crop: styles.meaning, description: "Inspiral links a Bounded AI passage to claims, propositions and conditions." },
  { image: discovery, ratio: 1, label: "Clusters", crop: styles.discovery, description: "Inspiral groups 25 Bounded AI clusters under Explain." },
  { image: article, ratio: 1370/900, label: "Article", crop: styles.article, description: "“An AI result can sound right to someone who knows the field and still be unsuitable for the enterprise process it is meant to support.”" },
  { image: evidence, ratio: 1190/930, label: "Evidence", crop: styles.evidence, description: "ContentStudio links the draft to ShiftBy’s Bounded AI source." },
];

export function Capture({ view }: { view: typeof views[number] }) {
  return <span className={view.crop}><DeferredImage src={view.image} alt="" sizes="(max-width: 720px) 92vw, 42vw" /></span>;
}
