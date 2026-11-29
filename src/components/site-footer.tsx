import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react";

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/kanprokagno", Icon: Facebook },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/kanprokagno", Icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/kanprokagno", Icon: Instagram },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <section>
            <h2 className="site-footer__heading">KanProkagno Innovation</h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-primary-foreground/75">
              Our mission is to provide quality products and services through innovation, integrity,
              and practical technology solutions.
            </p>
          </section>

          <section>
            <h2 className="site-footer__heading">Quick links</h2>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/training">Training</Link></li>
              <li><Link to="/blogs">Blog</Link></li>
              <li><Link to="/" hash="contact">Contact Us</Link></li>
            </ul>
          </section>

          <section>
            <h2 className="site-footer__heading">Follow us</h2>
            <div className="mt-4 flex gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-primary-foreground/25"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              ))}
            </div>
          </section>

          <section>
            <h2 className="site-footer__heading">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 shrink-0" size={16} aria-hidden="true" />
                <a href="mailto:info@prokagno.co.in">info@prokagno.co.in</a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 shrink-0" size={16} aria-hidden="true" />
                <a href="tel:+918985930500">+91 89859 30500</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 shrink-0" size={16} aria-hidden="true" />
                <span>17-2-40, Chinakakani, Mangalagiri, Guntur, Andhra Pradesh 522503</span>
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-10 border-t border-primary-foreground/20 pt-6 text-xs text-primary-foreground/65">
          <p>GSTIN: 37AAKCK9945K1ZO · DPIIT: DIPP169455 · MSME: UDYAM-AP-10-0065264</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} KanProkagno Innovation Private Limited. All rights reserved.</p>
            <p>Designed by KanProkagno Innovation Private Limited Team.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}