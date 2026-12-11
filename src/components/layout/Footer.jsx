import Image from "next/image";
import Link from "next/link";
import { site, navLinks } from "@/data/site";
import { collections } from "@/data/collections";

export default function Footer() {
  return (
    <footer>
      <div className="fg">
        <div>
          <div className="fl">
            <Image src="/images/img2.png" alt={`${site.name} logo`} width={64} height={64} />
            <span>{site.name}<small>Apparel Private Limited</small></span>
          </div>
          <p>{site.tagline}</p>
          <div className="so">
            <a href={site.social.instagram} aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={site.social.facebook} aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8z" />
              </svg>
            </a>
            <a href={`https://wa.me/${site.whatsapp}`} aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.4 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-4.9a8.4 8.4 0 1 1 16.2-3.6Z" />
                <path d="M8.6 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 2 .3.2.5.2.7 0l.7-.8c.2-.2.4-.3.7-.2l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.4-1.1.6-1.8.4-1-.2-2.2-.8-3.5-2-1.1-1-2-2.3-2.2-3.2-.3-1 .1-1.9.4-2.3Z" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          {navLinks.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </div>
        <div>
          <h4>Collections</h4>
          {collections.slice(0, 4).map((c) => <Link key={c.title} href="/collections">{c.title}</Link>)}
        </div>
        <div>
          <h4>Contact</h4>
          <span>{site.address}</span>
          <span>{site.phone}</span>
          <span>{site.email}</span>
          <span>{site.hours}</span>
        </div>
      </div>
      <div className="fb">
        <span>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
        <Link href="/">Back to top ↑</Link>
      </div>
    </footer>
  );
}
