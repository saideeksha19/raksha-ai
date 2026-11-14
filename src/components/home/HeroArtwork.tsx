import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ShieldIllustration } from "@/components/home/ShieldIllustration";

/**
 * Shows the supplied hero artwork once it is saved as
 * `public/hero-shield.png`; until then the built-in vector artwork keeps the
 * hero complete without a broken image or a failing network request.
 */
export function HeroArtwork() {
  const uploaded = fs.existsSync(path.join(process.cwd(), "public", "hero-shield.png"));

  if (uploaded) {
    return (
      <Image
        src="/hero-shield.png"
        alt="A green shield with a glowing red medical cross and a family protected by cupped hands, surrounded by SOS, siren, location, first-aid kit, AI assistant and a phone showing 112"
        width={1536}
        height={1024}
        priority
        className="h-full w-full object-contain"
      />
    );
  }

  return <ShieldIllustration className="h-full w-full object-contain" />;
}
