import { readFileSync } from "node:fs";
import { join } from "node:path";

// Only embed these reviewed repository assets. Dialogs still load the original files.
const assets = {
  governance: "governance/people-wheel.svg",
  memory: "organizational-memory/organizational-memory-master.svg",
};

export function HeroIllustration({ name, className }: {
  name: keyof typeof assets;
  className?: string;
}) {
  const source = readFileSync(join(process.cwd(), "public", assets[name]), "utf8");
  // Confine the standalone image's animation reset to the illustration.
  const svg = source.replace("<style>* {", "<style>.hero-foundation-svg * {");
  return <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
