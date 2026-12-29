import Link from "next/link";
import styles from "./capability-closing.module.css";

const valueSections = {
  overview: "",
  "organizational-memory": "#knowledge-continuity",
  "bounded-ai": "#ai-execution",
  "human-ai-accountability": "#accountability",
};

export function RelatedLinks({ current }: { current: keyof typeof valueSections }) {
  return (
    <div className={styles.relatedLinks}>
      <Link href="/governance">Governance by Design<span aria-hidden="true">&nbsp;→</span></Link>
      <a href={`/business-value${valueSections[current]}`}>Business Value<span aria-hidden="true">&nbsp;→</span></a>
    </div>
  );
}
