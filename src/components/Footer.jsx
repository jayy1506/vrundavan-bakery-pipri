import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { BAKERY_CONFIG } from '../config/bakery';

export default function Footer() {
  return (
    <footer className="border-t border-chocolate/10 bg-forest text-ivory pb-24 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="font-serif text-2xl font-semibold text-ivory">
              {BAKERY_CONFIG.name}
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-ivory/80">
              <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>{BAKERY_CONFIG.location}</span>
            </p>
            <div className="mt-4 inline-flex items-center rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-medium text-gold-soft">
              Sample Preview — Website demonstration only
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6"
          >
            <a
              href="#our-cakes"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-ivory/85 transition-colors hover:text-gold-soft"
            >
              Explore Cakes
            </a>
            <a
              href="#customize"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-ivory/85 transition-colors hover:text-gold-soft"
            >
              Custom Cake Enquiry
            </a>
            <a
              href={BAKERY_CONFIG.swiggyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-gold-soft transition-colors hover:text-ivory"
            >
              Order on Swiggy
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="mt-10 border-t border-ivory/15 pt-6 text-xs text-ivory/65">
          Illustrative cake visuals are for preview purposes only. Custom cake
          prices and availability are confirmed by the bakery.
        </div>
      </div>
    </footer>
  );
}
