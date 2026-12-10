import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, SlidersHorizontal } from 'lucide-react';
import { CAKES } from '../data/cakes';
import { BAKERY_CONFIG } from '../config/bakery';
import CakeArtwork from './CakeArtwork';

function CakeCard({ cake, index, onCustomize }) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, isHovered: false });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 8).toFixed(2)),
      rotateY: Number((x * 10).toFixed(2)),
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, isHovered: false });
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-1200 flex flex-col"
    >
      <div
        className={`preserve-3d group flex flex-1 flex-col justify-between rounded-3xl border ${cake.cardBorder} ${cake.cardBg} p-6 shadow-soft transition-all duration-300 ease-out hover:shadow-elevated sm:p-7`}
        style={
          tilt.isHovered && !prefersReducedMotion
            ? {
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(-4px)`,
              }
            : undefined
        }
      >
        <div>
          {/* Weight badge */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${cake.badgeBg}`}
            >
              {cake.defaultWeight}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-chocolate/60">
              Illustrative
            </span>
          </div>

          {/* Cake visual that rises on hover */}
          <div
            className={`my-4 transition-transform duration-300 ease-out ${
              prefersReducedMotion
                ? ''
                : 'group-hover:-translate-y-3 group-hover:scale-[1.03]'
            }`}
          >
            <CakeArtwork flavourId={cake.id} showStand={false} />
          </div>

          <h3 className={`font-serif text-2xl font-semibold ${cake.accentText}`}>
            {cake.name}
          </h3>
          <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-chocolate/65">
            {cake.visualSummary}
          </p>
          <p className="mt-3 text-base leading-relaxed text-chocolate/85">
            {cake.description}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => onCustomize(cake.shortName)}
            className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium shadow-sm transition-all active:scale-[0.98] ${cake.buttonStyle}`}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Customize
          </button>
          <a
            href={BAKERY_CONFIG.swiggyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-chocolate/20 bg-ivory/75 px-5 py-2.5 text-sm font-medium text-chocolate transition-colors hover:bg-ivory"
          >
            View on Swiggy
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedCakes({ onSelectFlavour }) {
  return (
    <section id="our-cakes" className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Signature Selection
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
            Find Your Favourite Flavour
          </h2>
          <p className="mt-3 text-base text-chocolate/80 sm:text-lg">
            Three delicious flavours for your next celebration.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
          {CAKES.map((cake, index) => (
            <CakeCard
              key={cake.id}
              cake={cake}
              index={index}
              onCustomize={onSelectFlavour}
            />
          ))}
        </div>

        <p className="mt-10 text-center text-sm font-medium text-chocolate/80">
          Custom cake prices and availability are confirmed by the bakery.
        </p>
      </div>
    </section>
  );
}
