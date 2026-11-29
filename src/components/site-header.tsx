import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteAssets } from "@/lib/site-assets";

const primaryLinks = [
  { label: "About Us", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Training", to: "/training" },
  { label: "Blog", to: "/blogs" },
] as const;

function linkIsActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <a className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:px-4 focus:py-2" href="#main">
        Skip to content
      </a>
      <div className="site-container site-header__inner">
        <Link to="/" aria-label="KanProkagno Innovation home">
          <img className="site-brand-logo" src={siteAssets.logo} alt="KanProkagno Innovation" />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
          {primaryLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="site-nav-link"
              data-active={linkIsActive(pathname, item.to)}
              aria-current={linkIsActive(pathname, item.to) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/" hash="training" className="site-nav-link">
            R&amp;D
          </Link>
          <Link to="/" hash="services" className="site-nav-link">
            Services
          </Link>
          <Link to="/" hash="contact" className="site-nav-link">
            Contact Us
          </Link>
        </nav>

        <Button
          variant="outline"
          size="icon"
          className="lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {menuOpen ? (
        <nav className="site-mobile-menu lg:hidden" id="mobile-site-menu" aria-label="Mobile navigation">
          <div className="site-container py-2">
            {primaryLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-1"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/" hash="training" className="px-1" onClick={() => setMenuOpen(false)}>
              R&amp;D
            </Link>
            <Link to="/" hash="services" className="px-1" onClick={() => setMenuOpen(false)}>
              Services
            </Link>
            <Link to="/" hash="contact" className="px-1" onClick={() => setMenuOpen(false)}>
              Contact Us
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}