type Variant = "hero" | "fragmented" | "reuse" | "capabilities" | "governance" | "practice";

const descriptions: Record<Variant, string> = {
  hero: "Enterprise records retain their context and can support reuse and further discovery.",
  fragmented: "Records are held across systems, teams and partners, making context harder to reconstruct.",
  reuse: "Earlier formulation research informs a new question while a scientist evaluates its relevance.",
  capabilities: "Three complementary organizational capabilities support Enterprise Understanding.",
  governance: "Knowledge, AI work and human decisions remain connected to evidence, quality and authority.",
  practice: "A qualified knowledge object can inform distinct editorial work and scoped exploration."
};

export function KnowledgeIllustration({ variant }: { variant: Variant }) {
  const title = descriptions[variant];
  return (
    <svg className={`knowledge-illustration knowledge-illustration--${variant}`} viewBox="0 0 560 360" role="img" aria-labelledby={`illustration-${variant}-title illustration-${variant}-description`} xmlns="http://www.w3.org/2000/svg">
      <title id={`illustration-${variant}-title`}>{title}</title>
      <desc id={`illustration-${variant}-description`}>{title}</desc>
      <defs>
        <linearGradient id={`context-${variant}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--color-accent-soft)" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
      </defs>
      <g className="illustration-lines" fill="none" stroke="var(--color-line)" strokeWidth="2">
        <path d="M112 178 C170 178 172 178 221 178" />
        <path d="M337 178 C386 178 385 104 443 104" />
        <path d="M337 178 C386 178 385 252 443 252" />
      </g>
      <g className="record-stack">
        <rect x="40" y="100" width="112" height="142" rx="18" fill="#fff" stroke="var(--color-line)" strokeWidth="2" />
        <rect x="54" y="115" width="112" height="142" rx="18" fill="#fff" stroke="var(--color-line)" strokeWidth="2" />
        <rect x="68" y="130" width="112" height="142" rx="18" fill="var(--color-surface-strong)" stroke="var(--color-accent)" strokeWidth="2" />
        <path d="M87 158h48M87 174h62M87 190h42" stroke="var(--color-ink-soft)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="94" cy="222" r="8" fill="var(--color-accent)" />
        <path d="M110 222h34" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" />
        <text x="16" y="305">Research + decisions</text>
      </g>
      <g className="context-object">
        <rect x="210" y="111" width="138" height="134" rx="28" fill={`url(#context-${variant})`} stroke="var(--color-accent)" strokeWidth="2" />
        <circle cx="279" cy="154" r="19" fill="var(--color-accent-soft)" stroke="var(--color-accent)" strokeWidth="2" />
        <circle cx="279" cy="154" r="5" fill="var(--color-accent)" />
        <path d="M249 190h60M259 207h40" stroke="var(--color-ink-muted)" strokeWidth="5" strokeLinecap="round" />
        <text x="210" y="277">Meaning + context</text>
      </g>
      <g className="opportunity-node">
        <circle cx="455" cy="104" r="35" fill="#fff" stroke="var(--color-accent)" strokeWidth="2" />
        <path d="M444 105h22M455 94v22" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" />
        <text x="409" y="158">Reuse</text>
        <circle cx="455" cy="252" r="35" fill="#fff" stroke="var(--color-line)" strokeWidth="2" />
        <path d="M440 260l11-18 8 12 11-18" fill="none" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="385" y="307">{variant === "reuse" ? "Evaluate + test" : "Further questions"}</text>
      </g>
      {variant === "fragmented" ? <g className="fragment-tags"><rect x="18" y="35" width="98" height="32" rx="16" /><rect x="229" y="35" width="82" height="32" rx="16" /><rect x="429" y="35" width="98" height="32" rx="16" /><text x="34" y="56">Systems</text><text x="245" y="56">Teams</text><text x="445" y="56">Partners</text></g> : null}
      {variant === "reuse" ? <g className="scientist"><circle cx="455" cy="241" r="6" fill="var(--color-accent)" /><path d="M440 265c2-11 8-16 15-16s13 5 15 16" fill="none" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" /></g> : null}
      {variant === "capabilities" ? <g className="capability-points"><circle cx="235" cy="82" r="9" /><circle cx="279" cy="72" r="9" /><circle cx="323" cy="82" r="9" /></g> : null}
      {variant === "governance" ? <g className="governance-points"><circle cx="279" cy="88" r="13" /><path d="M279 101v25M251 126h56" stroke="var(--color-accent)" strokeWidth="2" /></g> : null}
      {variant === "practice" ? <g className="practice-label"><rect x="211" y="90" width="138" height="22" rx="11" fill="var(--color-accent-soft)" /><text x="235" y="106">Qualified knowledge</text></g> : null}
    </svg>
  );
}
