export default function PassageDiagram({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 360 174" role="img" aria-label={label}>
      <defs>
        <linearGradient id="paper" x2="1" y2="1">
          <stop stopColor="white" /><stop offset="1" stopColor="#efebff" />
        </linearGradient>
        <linearGradient id="sourcePaper" x2="1" y2="1">
          <stop stopColor="white" /><stop offset="1" stopColor="#d7f5f1" />
        </linearGradient>
        <g id="sheet">
          <rect width="124" height="146" rx="7" />
        </g>
      </defs>
      <g transform="translate(44 28) skewX(-12) scale(.62)">
        <use href="#sheet" fill="url(#sourcePaper)" stroke="#51aaa7" />
        <path stroke="#89ceca" strokeWidth="3" d="M14 16h65M14 29h96M14 59h84M14 72h96M14 85h88M14 98h96M14 111h78M14 124h92" />
        <rect x="11" y="36" width="100" height="14" rx="3" fill="#7edbd0" />
        <path stroke="#087570" strokeWidth="2" d="M16 43h86" />
      </g>
      <g transform="translate(26 68) skewX(-12) scale(.62)">
        <use href="#sheet" fill="url(#paper)" stroke="#a99af3" />
        <path stroke="#c2b8f6" strokeWidth="3" d="M14 18h57M14 30h96M14 42h96M14 54h80M14 86h96M14 98h82M14 110h96M14 122h56" />
        <rect x="11" y="63" width="100" height="14" rx="3" fill="#ae93ff" />
        <path stroke="#7156cb" strokeWidth="2" d="M16 70h82" />
      </g>
      <g transform="translate(240 25) skewX(-12) scale(.91)">
        <use href="#sheet" fill="url(#paper)" stroke="#a99af3" />
        <path stroke="#c2b8f6" strokeWidth="3" d="M47 17h61M47 29h61M47 41h42M14 69h96M14 81h96M14 93h85M14 105h96M14 117h96M14 129h54" />
        <path fill="currentColor" d="m14 40 14-25h3l7 25h-6l-2-7H21l-4 7Zm8-10h7l-2-9Z" />
      </g>
      <circle cx="172" cy="93" r="43" fill="url(#paper)" stroke="#c5b8ff" />
      <path d="M155 73 197 93 155 113Z" stroke="#9269ef" strokeWidth="1.6" fill="none" />
      <g fill="#087570">
        <path d="M101 55 C125 55 128 73 155 73" fill="none" stroke="#087570" strokeWidth="1.7" />
        <circle cx="101" cy="55" r="3.2" />
        <circle cx="155" cy="73" r="6" />
      </g>
      <path d="M80 111 C113 122 124 113 155 113 M215 93 H224"
        fill="none" stroke="currentColor" strokeWidth="1.7" />
      <g fill="#8954ec">
        <circle cx="155" cy="113" r="6" />
        <circle cx="197" cy="93" r="6" />
      </g>
      <g fill="currentColor">
        <circle cx="80" cy="111" r="3.2" />
        <circle cx="224" cy="93" r="3.2" />
      </g>
    </svg>
  );
}
