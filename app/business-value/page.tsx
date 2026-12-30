import { governanceWheelAlt } from "@/content/governance-wheel";
import Image from "next/image";
import Link from "next/link";
import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import { Details, Enlarge } from "./expand";
import s from "./business-value.module.css";

export const metadata = getPageMetadata(pageMetadataEntries.businessValue);

const capabilities = [
  {
    name: "Organizational Memory",
    icon: (
      <path d="M2 13 24 2l22 11-22 11ZM2 24l22 11 22-11M2 35l22 11 22-11" />
    ),
  },
  {
    name: "Bounded AI",
    icon: (
      <>
        <rect x="9" y="9" width="30" height="30" rx="5" />
        <path d="M16 2v7m8-7v7m8-7v7M16 39v7m8-7v7m8-7v7M2 16h7m-7 8h7m-7 8h7M39 16h7m-7 8h7m-7 8h7" />
      </>
    ),
  },
  {
    name: "Human–AI Accountability",
    icon: (
      <>
        <circle cx="15" cy="14" r="7" />
        <circle cx="35" cy="14" r="7" />
        <path d="M2 40a13 13 0 0 1 26 0m-2-10a12 12 0 0 1 20 10" />
      </>
    ),
  },
];

const illustrations = [
  {
    title: "Connected context",
    src: "/organizational-memory/why-inspiral-context.svg",
    alt: "Records and conversations connect to meaning, conditions and evidence.",
    caption:
      "Connect records and conversations to their meaning, the conditions that apply and the evidence behind them.",
  },
  {
    title: "Task boundary",
    src: "/business-value/ai1440.webp",
    small: "/business-value/ai390.webp",
    alt: "Assigned work, permitted work and result requirements. Governing Doctrine guides who can authorize AI work and who remains responsible.",
    caption:
      "Define the purpose and context, the reasoning and actions AI may perform, and what makes the result acceptable. People set those limits and remain responsible.",
  },
  {
    title: "Accountability",
    src: "/business-value/people1440.webp",
    small: "/business-value/people390.webp",
    alt: "AI participation, human oversight and decision authority.",
    caption:
      "AI can participate in the work. People oversee it and retain authority to decide.",
  },
  {
    title: "Governance wheel",
    src: "/governance/people-wheel.svg",
    alt: governanceWheelAlt,
    caption:
      "People shape governance across business processes, data and knowledge, technology and operations.",
  },
];

function Illustration({ index }: { index: number }) {
  const { title, src, small, alt, caption } = illustrations[index];
  return (
    <Enlarge
      title={title}
      alt={alt}
      src={src}
      preview={
        <picture>
          {small && <source media="(max-width: 600px)" srcSet={small} />}
          <Image unoptimized alt={alt} src={src} width={840} height={500} />
        </picture>
      }
    >
      <p>{caption}</p>
    </Enlarge>
  );
}

function Metrics({ items }: { items: [number, string][] }) {
  return (
    <span className={s.metrics}>
      {items.map(([n, label]) => (
        <span key={label}>
          <strong>{n}</strong>
          {label}
        </span>
      ))}
    </span>
  );
}

function Discovery() {
  return (
    <Enlarge
      title="Knowledge Discovery"
      src="/business-value/discovery.webp"
      alt="ShiftBy’s three capability sources and their Explain clusters"
      preview={
        <span className={s.network}>
          <Image
            unoptimized
            src="/business-value/discovery.webp"
            alt="Knowledge Discovery"
            width={2674}
            height={1876}
          />
        </span>
      }
    >
      <p>
        A cluster links related ideas to supporting sources for a specific
        purpose. All 59 clusters in the local inventory qualified for “Explain”.
        Bounded AI has 25, Organizational Memory 19 and Human–AI Accountability
        15.
      </p>
    </Enlarge>
  );
}
function Approval() {
  return (
    <Enlarge
      title="Human approval"
      src="/governance/publish-approval.webp"
      alt="Ready for your approval. Confirm source disclosure before approving publication."
      preview={
        <Image
          unoptimized
            src="/governance/publish-approval.webp"
          width={1000}
          height={200}
          alt="Ready for your approval"
        />
      }
    >
      <p>
        The editor reviews the article and confirms source disclosure before
        approving publication. This image shows approval pending.
      </p>
    </Enlarge>
  );
}

const snapshot = [
  [
    "Qualified knowledge clusters",
    [
      "1 System",
      "3 Sources",
      "3 Capabilities",
      "19 Passages",
      "47 Meanings",
      "47 Paths",
      "47 Clusters",
    ],
  ],
  [
    "From knowledge to articles",
    [
      "54 Proposals",
      "44 Opportunities",
      "43 Audiences",
      "41 Briefs",
      "41 Asset Sets",
      "41 Articles",
    ],
  ],
  [
    "Article status · All",
    [
      "11 awaiting approval",
      "0 publishing",
      "17 published",
      "0 failed publications",
      "13 issues",
    ],
  ],
] as const;

function Publishing() {
  return (
    <div className={s.publishing}>
      <Details
        graphic
        title="ContentStudio snapshot"
        preview={
          <>
            <span className={s.dashboard}>View dashboard</span>
            <Metrics
              items={[
                [9, "Clusters used"],
                [36, "Articles generated"],
                [29, "Ready for review"],
                [17, "Verified publications"],
              ]}
            />
            <span className={s.hold}>
              Seven articles were held back during source checks.
            </span>
          </>
        }
      >
        <p>
          This dashboard shows 47 clusters. The discovery inventory in the
          previous section contains 59. In the publishing records, nine clusters
          supported 36 generated articles. Five generation failures bring the
          total to 41 records. Of the 36, 29 passed automated checks and seven were held.
          Publication was verified for 17.
        </p>
        {snapshot.map(([name, values]) => (
          <div key={name} className={s.group}>
            <h4>{name}</h4>
            <ul>
              {values.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </div>
        ))}
        <p>
          The 13 issues include seven grounding holds, five generation failures
          and one publication lineage mismatch. The mismatch passed editorial
          checks but is excluded from verified publications.
        </p>
        <a
          href="/business-value/contentstudio.webp"
          target="_blank"
          rel="noreferrer"
        >
          View original size ↗
        </a>
      </Details>
      <Approval />
      <p className={s.sub}>ShiftBy records through 28 December 2026</p>
    </div>
  );
}

const branches = [
  {
    title: "Develop knowledge",
    text: "Use the same passage to support related ideas.",
    icon: (
      <>
        <circle cx="11" cy="12" r="4" />
        <circle cx="33" cy="9" r="4" />
        <circle cx="26" cy="33" r="4" />
        <path d="M15 12L29 9M13 16L24 29M32 13L27 29" />
      </>
    ),
  },
  {
    title: "Discover opportunities",
    text: "One cluster can support several article proposals.",
    icon: (
      <>
        <circle cx="18" cy="18" r="13" />
        <path d="M28 28L39 39M14 14q1-5 6-3t0 7l-2 2M18 25h.1" />
      </>
    ),
  },
  {
    title: "Apply knowledge",
    text: "Explore questions in ChatGPT or draft articles in ContentStudio.",
    icon: (
      <>
        <rect x="5" y="6" width="22" height="28" rx="3" />
        <path d="M11 14H21M11 20H18M33 16H39V39H15M22 27H38M32 21L39 27L32 33" />
      </>
    ),
  },
];
function ReuseDiagram() {
  return (
    <span className={s.tree}>
      <span className={s.hub}>
        <svg aria-hidden="true" viewBox="0 0 48 38">
          <path
            d="M8 26L23 9L40 26Z"
            fill="none"
            stroke="#a9a2ff"
            strokeWidth="2"
          />
          <circle cx="8" cy="26" r="5" fill="#82e1ca" />
          <circle cx="23" cy="9" r="6" fill="white" />
          <circle cx="40" cy="26" r="5" fill="#82e1ca" />
        </svg>
        Qualified knowledge
      </span>
      <span className={s.limbs}>
        {branches.map(({ title, text, icon }) => (
          <span key={title} className={s.leaf}>
            <span className={s.symbol}>
              <svg
                viewBox="0 0 44 44"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {icon}
              </svg>
            </span>
            <span>
              <strong>{title}</strong>
              {text}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

function FurtherUses({ graphic = false }: { graphic?: boolean }) {
  return (
    <Details
      title="Where else could knowledge help?"
      graphic={graphic}
      preview={graphic ? <ReuseDiagram /> : "Explore further uses"}
    >
      <p>
        Beyond questions and articles, teams could explore other uses for the
        same knowledge.
      </p>
      <p className={s.note}>
        Check evidence, access and approval for each new use.
      </p>
      <p>
        <strong>More sources</strong> Explore how policies, decisions and
        research relate.
      </p>
      <p>
        <strong>New questions</strong> Investigate connections across business
        functions.
      </p>
      <p>
        <strong>More formats</strong> Adapt approved articles for training,
        video or social channels.
      </p>
    </Details>
  );
}
const useCases = [
  [
    "Legal & policy",
    "Which precedents apply?",
    "legal-policy",
    "legal-matter-hero.webp",
  ],
  [
    "Research & development",
    "What supports this product claim?",
    "research-development",
    "rd-claim-hero.svg",
  ],
  [
    "Supply chain",
    "Can production stay on schedule?",
    "supply-chain",
    "sc-delay-hero.svg",
  ],
  [
    "Cybersecurity",
    "Which rules apply to a partner portal?",
    "cybersecurity",
    "cyber-portal-hero.svg",
  ],
  [
    "Human resources",
    "Which policies need updating?",
    "hr-policy",
    "hr-leave-hero.svg",
  ],
];
const capabilityLinks = [
  "/capabilities/organizational-memory",
  "/capabilities/bounded-ai",
  "/capabilities/human-ai-accountability",
];
export default function BusinessValuePage() {
  return (
    <div className={s.page}>
      <section className={s.hero}>
        <div className={s.copy}>
          <p className={s.kicker}>Business value</p>
          <h1>
            Preserve knowledge. Improve execution.{" "}
            <em>Create further value.</em>
          </h1>
          <p>
            Put enterprise knowledge and AI to work while keeping people
            accountable for decisions and outcomes.
          </p>
          <p className={s.note}>With Governance by Design.</p>

          <Link className={s.action} href="#knowledge-continuity">
            Explore how ↓
          </Link>
        </div>
        <ul className={s.capabilities}>
          {capabilities.map(({ name, icon }, i) => (
            <li key={name}>
              <Link href={capabilityLinks[i]}>
                <svg
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icon}
                </svg>
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="knowledge-continuity" className={s.context}>
        <div className={s.copy}>
          <p className={s.kicker}>Knowledge continuity</p>
          <h2>
            Records remain. <em>Under&shy;standing can fade.</em>
          </h2>
          <p>
            People leave. Teams reorganize. Systems change. The reasoning behind
            decisions, business rules and exceptions can become difficult to
            recover.
          </p>
          <p className={s.note}>
            Preserve and connect knowledge so teams can build on previous work.
          </p>

          <Link className={s.action} href="/capabilities/organizational-memory">
            Organizational Memory →
          </Link>
        </div>
        <Illustration index={0} />
      </section>
      <section id="ai-execution" className={s.boundary}>
        <div className={s.copy}>
          <p className={s.kicker}>AI execution</p>
          <h2>
            Where can AI <em>improve productivity?</em>
          </h2>
          <p>
            AI can assist with routine checks, giving people more time to
            investigate exceptions.
          </p>
          <p className={s.note}>
            Define what AI may use and when it must correct its work or stop for
            review.
          </p>

          <Link className={s.action} href="/capabilities/bounded-ai">
            Bounded AI →
          </Link>
        </div>
        <Illustration index={1} />
      </section>
      <section id="accountability" className={s.people}>
        <div className={s.copy}>
          <p className={s.kicker}>Accountability</p>
          <h2>
            Who remains accountable <em>when AI acts?</em>
          </h2>
          <p>
            Define who can delegate work, authorize actions, challenge decisions
            and intervene.
          </p>
          <p className={s.note}>
            Keep human and organizational responsibility clear as work changes.
          </p>

          <Link
            className={s.action}
            href="/capabilities/human-ai-accountability"
          >
            Human–AI Accountability →
          </Link>
        </div>
        <Illustration index={2} />
      </section>
      <section className={s.wheel}>
        <div className={s.copy}>
          <p className={s.kicker}>Governance by Design</p>
          <h2>
            Improve the process. <em>Build governance into it.</em>
          </h2>
          <p>
            Remove unnecessary steps, connect relevant knowledge and identify
            where AI can assist.
          </p>
          <p className={s.note}>
            Build quality checks, data protection and cybersecurity into
            everyday work.
          </p>

          <Link className={s.action} href="/governance">
            Explore Governance by Design →
          </Link>
        </div>
        <Illustration index={3} />
      </section>
      <section className={s.discovery}>
        <div className={s.copy}>
          <p className={s.kicker}>Inside ShiftBy</p>
          <h2>
            We started with <em>our own business.</em>
          </h2>
          <p>
            Our founder needed to reuse research and publish articles with
            limited resources.
          </p>
          <p className={s.note}>
            We built Inspiral around our three capabilities and Governance by
            Design.
          </p>

          <Details
            title="Three sources. 59 clusters."
            preview="Explore discovery evidence"
          >
            <p>
              Inspiral identified 2,369 meanings in 30 passages. It included
              2,068 and set aside 301 for review.
            </p>
            <p>
              All 59 clusters qualified for one purpose, “Explain”. The counts
              come from ShiftBy’s local discovery inventory.
            </p>
            <Metrics
              items={[
                [25, "Bounded AI"],
                [19, "Organizational Memory"],
                [15, "Human–AI Accountability"],
              ]}
            />
            <Discovery />
          </Details>
        </div>
        <div>
          <Discovery />
          <Metrics
            items={[
              [3, "Capability pages"],
              [59, "Qualified knowledge clusters"],
            ]}
          />
          <p className={s.sub}>
            A cluster links related ideas to their sources. All 59 help explain
            a ShiftBy capability.
          </p>
        </div>
      </section>
      <section id="publishing-evidence" className={s.workflow}>
        <div className={s.copy}>
          <p className={s.kicker}>ShiftBy’s publishing workflow</p>
          <h2>
            One knowledge foundation. <em>Multiple uses.</em>
          </h2>
          <p>
            We use ChatGPT to explore our own knowledge and ContentStudio to
            draft articles for ShiftBy.sg.
          </p>
          <p className={s.note}>
            An editor reviews the article and decides whether to publish.
          </p>

          <Details title="What the checks showed." preview="View evidence">
            <p>
              Of 41 article records, five failed during generation. Of the 36
              articles generated, 21 received article or title corrections.
            </p>
            <p>
              ShiftBy records through 28 December 2026. No comparison with
              manual work was made.
            </p>
            <p>
              <strong>2 min 51 sec</strong> Median time from workflow start to
              review readiness for 29 articles. This excludes human approval.
            </p>
            <p>
              <strong>72.93% of recorded tokens</strong> Assessment, correction
              and source checks accounted for this share of AI activity. It
              measures neither cost nor quality.
            </p>
            <p>
              <strong>17 verified publications</strong> 29 articles passed
              automated checks, including source checks. Seven were held at the
              source check.
            </p>
            <Approval />
          </Details>
        </div>
        <Publishing />
      </section>
      <section className={s.reuse}>
        <div className={s.copy}>
          <p className={s.kicker}>Knowledge multiplication</p>
          <h2>
            One cluster. <em>Six articles ready for review.</em>
          </h2>
          <p>
            One Bounded AI cluster supported all six articles. Two had verified
            publication records.
          </p>
          <p className={s.note}>Each use needs its own evidence and review.</p>

          <FurtherUses />
        </div>
        <FurtherUses graphic />
      </section>
      <section className={s.industries}>
        <div className={s.copy}>
          <p className={s.kicker}>Illustrative applications</p>
          <h2>
            Where could this apply <em>in your business?</em>
          </h2>
          <p>
            These are just five possibilities across industries and business
            functions.
          </p>

          <Link className={s.action} href="https://inspiral.dev/use-cases">
            Explore use cases ↗
          </Link>
        </div>
        <ul className={s.cases}>
          {useCases.map(([name, question, path, asset]) => (
            <li key={name}>
              <a href={`https://inspiral.dev/use-cases/${path}`}>
                <Image
                  unoptimized
                  src={`/business-value/${asset}`}
                  alt=""
                  width={166}
                  height={105}
                />
                <span>
                  <strong>{name}</strong>
                  {question}
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className={s.closing}>
        <div className={s.copy}>
          <p className={s.kicker}>Your business opportunity</p>
          <h2>
            Start with <em>one business opportunity.</em>
          </h2>
          <p>
            Where does your organization lose knowledge, repeat work or face
            uncertainty about AI?
          </p>
          <p className={s.note}>
            Weigh the benefits against cost, quality, risk and accountability.
          </p>
          <Link className={s.cta} href="/contact?topic=business-value">
            Discuss your business needs →
          </Link>
          <Link className={s.action} href="/services">
            Explore our services →
          </Link>
        </div>
      </section>
    </div>
  );
}
