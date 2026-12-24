type Variant = "hero" | "reuse" | "capabilities" | "governance" | "practice";

type IllustrationCopy = { title: string; description: string };

const copy: Record<Variant, IllustrationCopy> = {
  hero: { title: "Enterprise records retain context", description: "Existing enterprise records retain meaning, support responsible reuse and open further questions." },
  reuse: { title: "Prior research informs a new investigation", description: "Earlier formulation research informs a new product question while a scientist evaluates applicability and testing needs." },
  capabilities: { title: "Three organizational capabilities", description: "Organizational Memory, Bounded AI and Human–AI Accountability work together to support Enterprise Understanding." },
  governance: { title: "Governance connects evidence, AI work and human decisions", description: "Evidence and quality inform AI work while legitimate human authority remains visible in decisions." },
  practice: { title: "Qualified knowledge supports distinct work", description: "A qualified knowledge foundation supports ContentStudio editorial work and scoped AI conversations." }
};

export function KnowledgeIllustration({ variant }: { variant: Variant }) {
  const { title, description } = copy[variant];
  const titleId = `illustration-${variant}-title`;
  const descriptionId = `illustration-${variant}-description`;
  return (
    <svg aria-labelledby={`${titleId} ${descriptionId}`} className={`knowledge-illustration knowledge-illustration--${variant}`} role="img" viewBox="0 0 560 360" xmlns="http://www.w3.org/2000/svg">
      <title id={titleId}>{title}</title><desc id={descriptionId}>{description}</desc>
      {variant === "hero" ? <HeroVisual /> : null}
      {variant === "reuse" ? <ReuseVisual /> : null}
      {variant === "capabilities" ? <CapabilitiesVisual /> : null}
      {variant === "governance" ? <GovernanceVisual /> : null}
      {variant === "practice" ? <PracticeVisual /> : null}
    </svg>
  );
}

function HeroVisual() { return <><path d="M160 180H222M340 180C390 180 388 105 444 105M340 180C390 180 388 255 444 255" fill="none" stroke="var(--color-line)" strokeWidth="2" /><RecordCard x={48} y={112} label="Existing records" /><ContextCard x={222} y={112} label="Retained meaning" /><OpportunityNode x={456} label="Reuse" /><OpportunityNode x={456} label="Further questions" muted /></>; }

function ReuseVisual() { return <><RecordCard x={28} y={112} label="Earlier research" /><path d="M168 182H244" fill="none" markerEnd="url(#reuse-arrow)" stroke="var(--color-accent)" strokeWidth="3" /><defs><marker id="reuse-arrow" markerHeight="7" markerWidth="7" orient="auto" refX="6" refY="3.5"><path d="M0 0L7 3.5L0 7z" fill="var(--color-accent)" /></marker></defs><circle cx="300" cy="180" fill="var(--color-accent-soft)" r="58" stroke="var(--color-accent)" strokeWidth="2" /><circle cx="300" cy="180" fill="none" r="22" stroke="var(--color-accent)" strokeWidth="5" /><path d="M316 196l24 24" stroke="var(--color-accent)" strokeLinecap="round" strokeWidth="6" /><text textAnchor="middle" x="300" y="274">Evaluate relevance</text><rect fill="#fff" height="120" rx="20" stroke="var(--color-line)" strokeWidth="2" width="126" x="408" y="116" /><path d="M432 150h64M432 168h42" stroke="var(--color-ink-soft)" strokeLinecap="round" strokeWidth="5" /><circle cx="434" cy="204" fill="var(--color-accent)" r="8" /><path d="M452 204h48" stroke="var(--color-accent)" strokeWidth="3" /><text textAnchor="middle" x="471" y="274">New investigation</text></>; }

function CapabilitiesVisual() { const cards: Array<[number, string[], string[]]> = [[42, ["Organizational", "Memory"], ["Retain context."]], [204, ["Bounded AI"], ["Bound AI work."]], [366, ["Human–AI", "Accountability"], ["Retain human", "authority."]]]; return <><path d="M82 88V130M280 88V130M478 88V130" stroke="var(--color-accent)" strokeWidth="2" />{cards.map(([x, title, detail]) => <g key={title.join("-")}><circle cx={x + 56} cy="72" fill="var(--color-accent)" r="12" /><rect fill="var(--color-surface-strong)" height="146" rx="18" stroke="var(--color-accent)" strokeWidth="2" width="150" x={x} y="130" /><text className="capability-label" x={x + 15} y="168">{title.map((line, index) => <tspan key={line} x={x + 15} dy={index === 0 ? 0 : 18}>{line}</tspan>)}</text><path d={`M${x + 15} 204h92`} stroke="var(--color-ink-soft)" strokeWidth="4" /><text className="capability-detail" x={x + 15} y="238">{detail.map((line, index) => <tspan key={line} x={x + 15} dy={index === 0 ? 0 : 18}>{line}</tspan>)}</text></g>)}<text x="165" y="320">One Enterprise Understanding outcome</text></>; }

function GovernanceVisual() { return <><path d="M74 180H484" stroke="var(--color-line)" strokeWidth="2" /><GovernanceNode x={92} label="Evidence" icon="▤" /><GovernanceNode x={280} label="AI work" icon="◇" /><GovernanceNode x={468} label="Human decisions" icon="✓" /><path d="M92 252V294M280 252V294M468 252V294" stroke="var(--color-accent)" strokeWidth="2" /><text x="42" y="328">Visible responsibility across the work</text></>; }

function PracticeVisual() { return <><rect fill="var(--color-accent-soft)" height="62" rx="31" stroke="var(--color-accent)" strokeWidth="2" width="212" x="174" y="42" /><text className="practice-label" x="220" y="79">Qualified knowledge</text><path d="M280 104V160M280 160C230 190 172 206 110 226M280 160C330 190 388 206 450 226" fill="none" stroke="var(--color-line)" strokeWidth="2" /><OutputCard x={22} label="ContentStudio" detail="Editorial work" /><OutputCard x={366} label="Scoped AI" detail="Further questions" /><circle cx="280" cy="180" fill="#fff" r="23" stroke="var(--color-accent)" strokeWidth="2" /><path d="M268 180h24M280 168v24" stroke="var(--color-accent)" strokeWidth="3" /><text x="206" y="328">One foundation, distinct uses</text></>; }

function RecordCard({ x, y, label }: { x: number; y: number; label: string }) { return <g><rect fill="#fff" height="142" rx="18" stroke="var(--color-line)" strokeWidth="2" width="112" x={x} y={y} /><path d={`M${x + 20} ${y + 44}h52M${x + 20} ${y + 62}h66M${x + 20} ${y + 80}h42`} stroke="var(--color-ink-soft)" strokeLinecap="round" strokeWidth="5" /><circle cx={x + 27} cy={y + 112} fill="var(--color-accent)" r="8" /><path d={`M${x + 43} ${y + 112}h34`} stroke="var(--color-accent)" strokeWidth="3" /><text x={x - 10} y={y + 178}>{label}</text></g>; }
function ContextCard({ x, y, label }: { x: number; y: number; label: string }) { return <g><rect fill="var(--color-accent-soft)" height="136" rx="24" stroke="var(--color-accent)" strokeWidth="2" width="118" x={x} y={y} /><circle cx={x + 59} cy={y + 43} fill="#fff" r="17" stroke="var(--color-accent)" strokeWidth="2" /><circle cx={x + 59} cy={y + 43} fill="var(--color-accent)" r="5" /><path d={`M${x + 30} ${y + 82}h58M${x + 40} ${y + 100}h38`} stroke="var(--color-ink-muted)" strokeLinecap="round" strokeWidth="5" /><text x={x - 8} y={y + 170}>{label}</text></g>; }
function OpportunityNode({ x, label, muted = false }: { x: number; label: string; muted?: boolean }) { const top = label === "Reuse"; return <g><circle cx={x} cy={top ? 105 : 255} fill="#fff" r="35" stroke={muted ? "var(--color-line)" : "var(--color-accent)"} strokeWidth="2" /><path d={top ? `M${x - 11} 105h22M${x} 94v22` : `M${x - 15} 263l11-18 8 12 11-18`} fill="none" stroke="var(--color-accent)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /><text textAnchor="middle" x={x} y={top ? 159 : 314}>{label}</text></g>; }
function GovernanceNode({ x, label, icon }: { x: number; label: string; icon: string }) { return <g><circle cx={x} cy="180" fill="var(--color-accent-soft)" r="52" stroke="var(--color-accent)" strokeWidth="2" /><text className="governance-icon" textAnchor="middle" x={x} y="194">{icon}</text><text textAnchor="middle" x={x} y="260">{label}</text></g>; }
function OutputCard({ x, label, detail }: { x: number; label: string; detail: string }) { return <g><rect fill="#fff" height="94" rx="18" stroke="var(--color-line)" strokeWidth="2" width="172" x={x} y="226" /><text className="output-label" x={x + 18} y="260">{label}</text><text x={x + 18} y="288">{detail}</text></g>; }
