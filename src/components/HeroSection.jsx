import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import CakeArtwork from './CakeArtwork';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const handleMouseMove = (e) => {
    if (!isDesktop || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 10).toFixed(2)),
      rotateY: Number((x * 12).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-[#FBF5E8] to-pistachio-soft/75 pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      {/* Subtle decorative cream & pista backdrop */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-pistachio/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Copy Column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-pistachio/50 bg-ivory/90 px-3.5 py-1.5 text-xs font-medium tracking-wide text-forest shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Pipri, Wardha • Signature Rasmalai &amp; Classic Cakes</span>
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-forest sm:text-5xl lg:text-[3.5rem]">
            Celebration Cakes in Pipri
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-chocolate/85 sm:text-lg">
            From classic chocolate favourites to rich Rasmalai flavours, make your
            special moments a little sweeter.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#our-cakes"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-base font-medium text-ivory shadow-elevated transition-all hover:bg-forest-soft hover:-translate-y-0.5 active:translate-y-0"
            >
              Browse Cakes
            </a>
            <a
              href="#customize"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-chocolate/25 bg-ivory/90 px-7 py-3.5 text-base font-medium text-chocolate shadow-sm transition-all hover:border-forest hover:bg-pistachio-soft/60 hover:text-forest"
            >
              Custom Cake Enquiry
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* 3D Layered Rasmalai Centrepiece */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="perspective-1200 lg:col-span-6"
        >
          <div
            className="preserve-3d relative mx-auto max-w-[440px] rounded-[2rem] border border-pistachio/40 bg-gradient-to-br from-ivory/90 via-[#F8F3E5] to-[#E6EED9] p-5 shadow-elevated transition-transform duration-300 ease-out sm:p-8"
            style={
              isDesktop && !prefersReducedMotion
                ? {
                    transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                  }
                : undefined
            }
          >
            {/* Soft studio pedestal glow */}
            <div
              className="pointer-events-none absolute inset-6 rounded-full bg-ivory/70 blur-2xl"
              aria-hidden="true"
            />

            {/* Floating 3D Cake Layer */}
            <div
              className={`relative z-10 ${
                prefersReducedMotion ? '' : 'animate-cake-breathe'
              }`}
              style={{ transform: 'translateZ(24px)' }}
            >
              <CakeArtwork
                flavourId="rasmalai"
                showStand={true}
                floatingGarnish={!prefersReducedMotion}
              />
            </div>

            {/* Subtle caption */}
            <div
              className="relative z-20 mt-2 flex items-center justify-between rounded-2xl border border-gold/30 bg-ivory/90 px-4 py-2.5 text-xs text-chocolate/80 shadow-sm"
              style={{ transform: 'translateZ(14px)' }}
            >
              <span className="font-serif text-sm font-semibold text-forest">
                Signature Rasmalai Cake
              </span>
              <span className="text-[11px] uppercase tracking-wider text-chocolate/65">
                Illustrative Preview
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
