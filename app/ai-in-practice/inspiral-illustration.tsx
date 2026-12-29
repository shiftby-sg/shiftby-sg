import styles from "./inspiral-illustration.module.css";

export default function InspiralIllustration() {
  return (
    <figure className={styles.diagram} aria-label="How ShiftBy applies three capabilities in Inspiral">
      <div className={styles.inputs}>
        <div>
          <svg viewBox="0 0 72 64" aria-hidden="true">
            <circle cx="36" cy="32" r="29" fill="#e2f5ef" stroke="none" />
            <path d="m15 22 20 12 21-16M35 34l-13 14m13-14 18 12M35 34V13" />
            <g fill="white">
              <circle cx="15" cy="22" r="5" /><circle cx="56" cy="18" r="6" />
              <circle cx="22" cy="48" r="6" /><circle cx="53" cy="46" r="5" /><circle cx="35" cy="13" r="4" />
            </g>
            <circle cx="35" cy="34" r="8" fill="currentColor" />
          </svg>
          Organizational <br />Memory
        </div>
        <div>
          <svg viewBox="0 0 72 64" aria-hidden="true">
            <circle cx="36" cy="32" r="29" fill="#eeedfc" stroke="none" />
            <path d="M27 12H15v40h12m18-40h12v40H45" />
            <path d="M36 16c2 10 5 14 15 16-10 2-13 6-15 16-2-10-5-14-15-16 10-2 13-6 15-16Z" fill="#968cef" />
            <path d="M46 13v8m-4-4h8" />
          </svg>
          Bounded <br />AI
        </div>
        <div>
          <svg viewBox="0 0 72 64" aria-hidden="true">
            <circle cx="36" cy="32" r="29" fill="#e6f2fe" stroke="none" />
            <circle cx="31" cy="21" r="10" fill="white" />
            <path d="M12 51c2-23 36-23 38 0" fill="#b8dbf8" />
            <circle cx="51" cy="42" r="12" fill="white" />
            <path d="m45 42 4 4 8-9" strokeWidth="3" />
          </svg>
          Human–AI <br />Accountability
        </div>
      </div>

      <div className={styles.core}>
        <svg className={styles.flow} viewBox="0 0 600 290" preserveAspectRatio="none" aria-hidden="true">
          <path stroke="#49a393" d="M100 6C100 88 208 24 274 90" />
          <path stroke="#8176ce" d="M300 6V84" />
          <path stroke="#5895c7" d="M500 6C500 88 392 24 326 90" />
          <circle cx="100" cy="6" r="4" fill="#158471" />
          <circle cx="300" cy="6" r="4" fill="#655abb" />
          <circle cx="500" cy="6" r="4" fill="#347eb9" />
          <path stroke="#49a393" d="M267 193C231 240 150 219 150 282" />
          <path stroke="#8176ce" d="M333 193C369 240 450 219 450 282" />
          <path stroke="#158471" d="m142 274 8 10 8-10" />
          <path stroke="#655abb" d="m442 274 8 10 8-10" />
        </svg>
        <div className={styles.orbit}>
          <svg viewBox="0 0 132 88" aria-hidden="true">
            <path d="m66 39 57 22-57 23L9 61Z" fill="#b5e6de" stroke="#207a70" />
            <path d="m66 23 57 22-57 23L9 45Z" fill="#c8c4fa" stroke="#6357bb" />
            <path d="m66 6 57 22-57 23L9 28Z" fill="#1d867b" stroke="#145e57" />
            <path stroke="white" d="m43 28 23-9 23 9-23 9Z" />
            <circle cx="66" cy="28" r="4" fill="white" stroke="none" />
          </svg>
          <strong>Inspiral</strong>
          <span>Governance by Design</span>
        </div>
      </div>

      <div className={styles.outputs}>
        <div>
          <svg viewBox="0 0 96 70" aria-hidden="true">
            <path d="M21 12h44v52H21z" fill="#c9ede5" />
            <path d="M29 5h32l12 12v40H29Z" fill="white" />
            <path d="M61 5v12h12M38 18h13M38 27h24M38 35h16M38 43h9" />
            <circle cx="65" cy="43" r="14" fill="#dff8f1" />
            <path d="m75 54 11 11" strokeWidth="5" />
          </svg>
          <strong>Internal use</strong>
          Research and publishing
        </div>
        <div>
          <svg viewBox="0 0 96 70" aria-hidden="true">
            <rect x="10" y="7" width="76" height="56" rx="5" fill="#eeedff" />
            <path d="M10 19h76M17 13h2m5 0h2m5 0h2M48 32v10M28 49v-7h40v7" />
            <path d="M38 25h20v11H38ZM19 48h18v9H19ZM59 48h18v9H59Z" fill="white" />
          </svg>
          <strong>Reference architecture</strong>
          Governance in practice
        </div>
      </div>
      <figcaption>Inspiral is non-commercial.</figcaption>
    </figure>
  );
}
