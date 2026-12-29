import Link from "next/link";
import { RelatedLinks } from "./related-links";
import styles from "./capability-closing.module.css";

const capabilities = [
  { slug: "organizational-memory", title: "Organizational Memory", description: "Preserve knowledge and context as people and roles change." },
  { slug: "bounded-ai", title: "Bounded AI", description: "Keep AI tasks, agents and workflows within agreed limits." },
  { slug: "human-ai-accountability", title: "Human–AI Accountability", description: "Keep responsibility, authority and oversight clear." }
];

const services = {
  "organizational-memory": ["enterprise-knowledge-context-architecture", "Enterprise Knowledge & Context Architecture"],
  "bounded-ai": ["ai-agentic-solution-architecture", "AI & Agentic Solution Architecture"]
};

export function CapabilityClosing({ current }: { current: keyof typeof services }) {
  const [anchor, service] = services[current];
  return (
    <section className={styles.closing} aria-labelledby="together-title">
      <p className={styles.kicker}>Enterprise Understanding</p>
      <h2 id="together-title">Three capabilities <em>working together.</em></h2>
      <p>Human–AI Accountability applies across both Organizational Memory and Bounded AI.</p>
      <nav aria-label="Capabilities">
        {capabilities.map(({ slug, title, description }) => {
          const content = <><h3>{title}</h3><p>{description}</p></>;
          return slug === current
            ? <div key={slug} aria-current="page">{content}<span>Current capability</span></div>
            : <Link key={slug} href={`/capabilities/${slug}`}>{content}<span>View capability →</span></Link>;
        })}
      </nav>
      <RelatedLinks current={current} />
      <a href={`/services#${anchor}`}>Explore {service}&nbsp;→</a>
    </section>
  );
}
