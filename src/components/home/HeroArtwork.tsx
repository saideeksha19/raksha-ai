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
        alt="A soft 3D shield with a medical cross held by a hand, surrounded by SOS, first-aid, location and AI icons"
        width={1024}
        height={765}
        priority
        className="h-full w-full object-contain"
      />
    );
  }

  return <ShieldIllustration className="h-full w-full object-contain" />;
}
