import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section" style={{ textAlign: "center" }}>
      <h1>Page not found</h1>
      <p className="lead">This page doesn&apos;t exist or has moved.</p>
      <p><Link className="btn" href="/">Back to home</Link></p>
    </section>
  );
}
