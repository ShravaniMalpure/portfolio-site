import { SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>&copy; {new Date().getFullYear()} {SITE.name}. All project data on this site is synthetic unless stated.</p>
      </div>
    </footer>
  );
}
