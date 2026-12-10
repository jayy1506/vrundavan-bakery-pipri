import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cake, PenLine, ClipboardCheck } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Choose your favourite cake.',
    description: 'Pick from Rasmalai, Black Forest, or Chocolate Truffle.',
    icon: Cake,
  },
  {
    number: '02',
    title: 'Personalize your celebration.',
    description: 'Set the weight, pickup date, 12-hour pickup time, and cake message.',
    icon: PenLine,
  },
  {
    number: '03',
    title: 'Preview and copy your enquiry.',
    description: 'Review your structured message and copy it in one tap.',
    icon: ClipboardCheck,
  },
];

export default function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-y border-chocolate/10 bg-ivory-deep/50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Simple Workflow
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
            How It Works
          </h2>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Connector line on desktop */}
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent md:block"
            aria-hidden="true"
          />

          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative flex flex-col items-center rounded-3xl border border-chocolate/10 bg-ivory p-7 text-center shadow-soft"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/40 bg-pistachio-soft text-forest shadow-sm">
                  <Icon className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
                </div>
                <span className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  Step {step.number}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-forest">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-chocolate/80">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
