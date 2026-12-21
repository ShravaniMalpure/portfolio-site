"use client";
import { useState } from "react";

/** Shows /profile.jpg when it exists in public/, otherwise the initials. */
export default function Avatar({ initials, name, size = 88, className = "" }: { initials: string; name: string; size?: number; className?: string }) {
  const [ok, setOk] = useState(true);
  return (
    <div className={`avatar ${className}`} style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {ok && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/profile.jpg" alt={`Photo of ${name}`} width={size} height={size} onError={() => setOk(false)} />
      )}
      {!ok && <span aria-hidden>{initials}</span>}
    </div>
  );
}
