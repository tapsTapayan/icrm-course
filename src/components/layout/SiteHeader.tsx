"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const primary = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/weeks", label: "Weeks", match: (p: string) => p.startsWith("/weeks") || p.startsWith("/materials") },
  { href: "/course", label: "Course", match: (p: string) => p.startsWith("/course") },
];

const more = [
  { href: "/laboratories", label: "Laboratories" },
  { href: "/resources", label: "Resources" },
  { href: "/search", label: "Search" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isTeacher = pathname.startsWith("/teacher");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className="site-header no-print">
        <div className="container site-nav">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden />
            <span>
              <p className="brand-code">PSM-IA602</p>
              <p className="brand-title">Industrial Cybersecurity Risk Management</p>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {primary.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="nav-link"
                aria-current={l.match(pathname) ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
            <details className="nav-more">
              <summary className="nav-link">More</summary>
              <div className="nav-more-panel" role="menu">
                {more.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    role="menuitem"
                    aria-current={pathname.startsWith(l.href) ? "page" : undefined}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </details>
            <Link
              href={isTeacher ? "/teacher" : "/teacher/login"}
              className="btn btn-secondary nav-teacher"
              aria-current={isTeacher ? "page" : undefined}
            >
              Teacher
            </Link>
          </nav>

          <button
            type="button"
            className="nav-menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        {open ? (
          <nav id="mobile-nav" className="nav-mobile container" aria-label="Mobile">
            {[...primary, ...more].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="nav-mobile-link"
                aria-current={
                  "match" in l && typeof l.match === "function"
                    ? l.match(pathname)
                      ? "page"
                      : undefined
                    : pathname.startsWith(l.href)
                      ? "page"
                      : undefined
                }
              >
                {l.label}
              </Link>
            ))}
            <Link href={isTeacher ? "/teacher" : "/teacher/login"} className="nav-mobile-link">
              Teacher area
            </Link>
          </nav>
        ) : null}
      </header>
    </>
  );
}
