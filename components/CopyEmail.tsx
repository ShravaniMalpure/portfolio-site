"use client";
import { useState } from "react";
import { Copy } from "./Icons";

export default function CopyEmail({ email }: { email: string }) {
  const [msg, setMsg] = useState("Copy email");
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setMsg("Copied"); }
    catch { setMsg("Copy failed"); }
    setTimeout(() => setMsg("Copy email"), 2000);
  };
  return <button type="button" className="btn ghost on-dark" onClick={copy}><Copy /> <span aria-live="polite">{msg}</span></button>;
}
