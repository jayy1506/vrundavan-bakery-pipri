import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ShoppingBag, Sparkles, ExternalLink, ArrowDown } from 'lucide-react';
import { BAKERY_CONFIG } from '../config/bakery';

export default function OrderingComparison() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Two Easy Ways to Order
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
            Regular Orders vs Custom Cakes
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {/* Regular Cake Orders */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-3xl border border-chocolate/15 bg-ivory-deep/60 p-7 shadow-soft sm:p-9"
          >
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-forest">
                Regular Cake Orders
              </h3>
              <p className="mt-3 text-base leading-relaxed text-chocolate/80">
                Browse the bakery&apos;s existing menu and order through Swiggy.
              </p>
            </div>
            <div className="mt-8">
              <a
                href={BAKERY_CONFIG.swiggyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-ivory shadow-sm transition-all hover:bg-forest-soft"
              >
                Order on Swiggy
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Custom Cake Enquiries */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl border border-pistachio/60 bg-pistachio-soft/80 p-7 shadow-soft sm:p-9"
          >
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-ivory">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-forest">
                Custom Cake Enquiries
              </h3>
              <p className="mt-3 text-base leading-relaxed text-chocolate/85">
                Select your flavour, weight, pickup time and personalized message.
                Generate a single enquiry for the bakery to confirm.
              </p>
            </div>
            <div className="mt-8">
              <a
                href="#customize"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest/30 bg-ivory px-6 py-3 text-sm font-medium text-forest shadow-sm transition-all hover:bg-forest hover:text-ivory"
              >
                Customize Your Cake
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
