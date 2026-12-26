import { existsSync } from "node:fs";
import { join } from "node:path";
import { INITIALS, SITE } from "@/lib/data";

/** Shows public/profile.jpg if it exists at build time, otherwise the initials. */
export default function Avatar({ size = 56 }: { size?: number }) {
  const has = existsSync(join(process.cwd(), "public", "profile.jpg"));
  return (
    <div className="avatar" style={{ width: size, height: size, fontSize: size * 0.34 }}>
      {has ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/profile.jpg" alt={`Photo of ${SITE.name}`} width={size} height={size} />
      ) : <span aria-hidden>{INITIALS}</span>}
    </div>
  );
}
