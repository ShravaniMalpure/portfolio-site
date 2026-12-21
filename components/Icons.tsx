const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", "aria-hidden": true };
export const Sun = () => <svg {...P}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>;
export const Moon = () => <svg {...P}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>;
export const Menu = () => <svg {...P}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
export const Close = () => <svg {...P}><path d="M6 6l12 12M18 6L6 18"/></svg>;
export const Mail = () => <svg {...P}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>;
export const Linkedin = () => <svg {...P}><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13a3 3 0 0 1 6 0v4"/></svg>;
export const Github = () => <svg {...P}><path d="M9 19c-4 1.2-4-2-6-2.5M15 21v-3.2a2.8 2.8 0 0 0-.8-2.2c2.700-.3 5.500-1.300 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.300 4.300 0 0 0-.1-3.200s-1-.3-3.300 1.300a11.400 11.400 0 0 0-6 0C6.700 2.800 5.700 3.100 5.700 3.100a4.300 4.300 0 0 0-.1 3.200A4.600 4.600 0 0 0 4.300 9.500c0 4.600 2.800 5.700 5.500 6A2.800 2.800 0 0 0 9 17.800V21"/></svg>;
export const File = () => <svg {...P}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>;
export const Link = () => <svg {...P}><path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/></svg>;
export const Arrow = () => <svg {...P} width="16" height="16" style={{width:16,height:16}}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
export const iconFor = (label: string) => {
  const l = label.toLowerCase();
  if (l.includes("linkedin")) return <Linkedin />;
  if (l.includes("github")) return <Github />;
  if (l.includes("mail")) return <Mail />;
  if (l.includes("resume")) return <File />;
  return <Link />;
};
