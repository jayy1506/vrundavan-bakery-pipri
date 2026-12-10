import React, { useState } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { BAKERY_CONFIG } from '../config/bakery';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Cakes', href: '#our-cakes' },
  { label: 'Customize', href: '#customize' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-chocolate/10 bg-ivory/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Wordmark + subtle Sample Preview badge */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 rounded-lg py-1"
        >
          <span className="font-serif text-xl font-semibold tracking-tight text-forest sm:text-2xl">
            Vrundavan Bakery
          </span>
          <span className="inline-flex items-center rounded-full border border-gold/60 bg-gold/15 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-chocolate">
            Sample Preview
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-chocolate/80 transition-colors hover:text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 rounded px-1 py-1"
            >
              {item.label}
            </a>
          ))}
          <a
            href={BAKERY_CONFIG.swiggyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-forest/20 bg-forest px-5 py-2 text-sm font-medium text-ivory shadow-sm transition-all hover:bg-forest-soft hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            Order on Swiggy
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-chocolate/15 bg-ivory-deep/60 text-chocolate transition-colors hover:bg-ivory-deep md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Collapsible Menu */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-chocolate/10 bg-ivory px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-chocolate transition-colors hover:bg-pistachio-soft hover:text-forest"
              >
                {item.label}
              </a>
            ))}
            <a
              href={BAKERY_CONFIG.swiggyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-base font-medium text-ivory shadow-sm transition-colors hover:bg-forest-soft"
            >
              Order on Swiggy
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
