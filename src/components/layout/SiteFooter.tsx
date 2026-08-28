import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer no-print">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">PSM-IA602</p>
          <p className="footer-copy">
            Industrial Cybersecurity Risk Management
            <br />
            CIT–University · Computer Engineering
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <Link href="/weeks">Weeks</Link>
          <Link href="/course">Course information</Link>
          <Link href="/search">Search</Link>
          <Link href="/teacher/login">Teacher access</Link>
        </nav>
      </div>
    </footer>
  );
}
