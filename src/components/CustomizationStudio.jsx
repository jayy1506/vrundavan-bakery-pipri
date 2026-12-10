import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  RotateCcw,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { CAKES, WEIGHT_OPTIONS, WEIGHT_SCALE_MAP } from '../data/cakes';
import {
  getTodayDateString,
  getNextSaturdayDateString,
  formatTime12Hour,
  validateEnquiryForm,
  buildWhatsAppMessage,
  copyTextToClipboard,
} from '../utils/enquiry';
import CakeArtwork from './CakeArtwork';
import WhatsAppPreview from './WhatsAppPreview';

export default function CustomizationStudio({
  selectedFlavour,
  onFlavourChange,
  formRef,
}) {
  const prefersReducedMotion = useReducedMotion();
  const previewRef = useRef(null);
  const todayStr = getTodayDateString();

  const [weight, setWeight] = useState('1 kg');
  const [customWeight, setCustomWeight] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('18:00');
  const [cakeMessage, setCakeMessage] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  const activeCake =
    CAKES.find((c) => c.shortName === selectedFlavour) || CAKES[0];
  const cakeScale = WEIGHT_SCALE_MAP[weight] || 1;
  const formattedTime12 = formatTime12Hour(pickupTime);

  const currentFormState = {
    flavour: selectedFlavour,
    weight,
    customWeight,
    pickupDate,
    pickupTime,
    cakeMessage,
    notes,
  };

  const handlePreviewEnquiry = (e) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm(currentFormState);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const msg = buildWhatsAppMessage(currentFormState);
    setGeneratedMessage(msg);
    setCopied(false);

    setTimeout(() => {
      previewRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }, 80);
  };

  const handleTrySample = () => {
    const nextSat = getNextSaturdayDateString();
    const sampleState = {
      flavour: 'Rasmalai',
      weight: '1 kg',
      customWeight: '',
      pickupDate: nextSat,
      pickupTime: '18:00',
      cakeMessage: 'Happy Birthday Aarav',
      notes: '',
    };

    onFlavourChange(sampleState.flavour);
    setWeight(sampleState.weight);
    setCustomWeight('');
    setPickupDate(sampleState.pickupDate);
    setPickupTime(sampleState.pickupTime);
    setCakeMessage(sampleState.cakeMessage);
    setNotes('');
    setErrors({});
    setCopied(false);

    const msg = buildWhatsAppMessage(sampleState);
    setGeneratedMessage(msg);

    setTimeout(() => {
      previewRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }, 120);
  };

  const handleReset = () => {
    onFlavourChange('Rasmalai');
    setWeight('1 kg');
    setCustomWeight('');
    setPickupDate('');
    setPickupTime('18:00');
    setCakeMessage('');
    setNotes('');
    setErrors({});
    setGeneratedMessage('');
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generatedMessage) return;
    const ok = await copyTextToClipboard(generatedMessage);
    if (ok) {
      setCopied(true);
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 3200);
      setTimeout(() => setCopied(false), 3200);
    }
  };

  const handleEditEnquiry = () => {
    formRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id="customize"
      ref={formRef}
      className="bg-gradient-to-b from-pistachio-soft/45 to-ivory py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Custom Cake Studio
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
            Your Celebration. Your Cake.
          </h2>
          <p className="mt-3 text-base text-chocolate/80">
            Personalize your flavour, weight, and pickup details to generate a
            clean enquiry message for the bakery.
          </p>
        </div>

        {/* Two-column Studio */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Side — Live Cake Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              className={`relative overflow-hidden rounded-3xl border border-chocolate/15 bg-gradient-to-br ${activeCake.previewBg} p-6 shadow-soft transition-colors duration-500 sm:p-8`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-chocolate/60">
                    Live Preview
                  </span>
                  <h3 className={`font-serif text-2xl font-semibold ${activeCake.accentText}`}>
                    {activeCake.name}
                  </h3>
                </div>
                <span className="rounded-full border border-chocolate/15 bg-ivory/90 px-3.5 py-1.5 text-xs font-semibold text-forest shadow-sm">
                  {weight === 'Custom weight' && customWeight.trim()
                    ? customWeight.trim()
                    : weight}
                </span>
              </div>

              {/* Animated Cake Stage */}
              <div className="my-6 flex min-h-[250px] items-center justify-center sm:min-h-[280px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCake.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 8 }}
                    animate={{ opacity: 1, scale: cakeScale, y: 0 }}
                    exit={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: -8 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="w-full max-w-[300px]"
                  >
                    <CakeArtwork flavourId={activeCake.id} showStand={true} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Decorative Cake-Message Plaque */}
              <div
                className={`mx-auto max-w-xs rounded-2xl border px-4 py-3 text-center shadow-sm transition-colors ${activeCake.plaqueBg}`}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] opacity-65">
                  Message on Cake
                </p>
                <p className="mt-1 min-h-[1.5rem] break-words font-display text-lg font-semibold italic">
                  {cakeMessage.trim() ? cakeMessage.trim() : 'Your celebration message'}
                </p>
              </div>

              <p className="mt-5 text-center text-xs leading-relaxed text-chocolate/70">
                This visualization is illustrative; the final cake design may vary.
              </p>
            </div>
          </div>

          {/* Right Side — Quick Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handlePreviewEnquiry}
              noValidate
              className="rounded-3xl border border-chocolate/15 bg-ivory p-6 shadow-soft sm:p-8"
            >
              {/* One-Click Demo Bar */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-ivory-deep/70 px-4 py-3">
                <span className="text-xs font-medium text-chocolate/80">
                  Want to see how the enquiry works in seconds?
                </span>
                <button
                  type="button"
                  onClick={handleTrySample}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-forest/25 bg-ivory px-4 py-1.5 text-xs font-semibold text-forest shadow-sm transition-all hover:bg-forest hover:text-ivory"
                >
                  <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  Try Sample Enquiry
                </button>
              </div>

              {/* Cake Flavour */}
              <div role="group" aria-labelledby="flavour-group-label">
                <span id="flavour-group-label" className="block text-sm font-semibold text-forest">
                  Cake flavour <span className="text-burgundy">*</span>
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {CAKES.map((cake) => {
                    const isSelected = selectedFlavour === cake.shortName;
                    return (
                      <button
                        key={cake.id}
                        type="button"
                        onClick={() => {
                          onFlavourChange(cake.shortName);
                          setErrors((prev) => ({ ...prev, flavour: undefined }));
                        }}
                        aria-pressed={isSelected}
                        className={`min-h-[46px] rounded-2xl border px-4 py-2.5 text-sm font-medium transition-all ${
                          isSelected
                            ? 'border-forest bg-forest text-ivory shadow-sm'
                            : 'border-chocolate/20 bg-ivory-deep/40 text-chocolate hover:border-forest/50 hover:bg-pistachio-soft/50'
                        }`}
                      >
                        {cake.shortName}
                      </button>
                    );
                  })}
                </div>
                {errors.flavour && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-burgundy">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.flavour}
                  </p>
                )}
              </div>

              {/* Cake Weight */}
              <div className="mt-6" role="group" aria-labelledby="weight-group-label">
                <span id="weight-group-label" className="block text-sm font-semibold text-forest">
                  Cake weight <span className="text-burgundy">*</span>
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {WEIGHT_OPTIONS.map((option) => {
                    const isSelected = weight === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setWeight(option);
                          setErrors((prev) => ({ ...prev, weight: undefined }));
                        }}
                        aria-pressed={isSelected}
                        className={`min-h-[44px] rounded-full border px-5 py-2 text-sm font-medium transition-all active:scale-95 ${
                          isSelected
                            ? 'border-forest bg-forest text-ivory shadow-sm'
                            : 'border-chocolate/20 bg-ivory-deep/40 text-chocolate hover:border-forest/50'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {weight === 'Custom weight' && (
                  <div className="mt-3">
                    <input
                      type="text"
                      value={customWeight}
                      onChange={(e) => setCustomWeight(e.target.value)}
                      maxLength={30}
                      placeholder="Optional: e.g., 1.5 kg or 3 kg"
                      aria-label="Specify custom weight"
                      className="min-h-[44px] w-full rounded-xl border border-chocolate/20 bg-ivory px-4 py-2.5 text-base text-chocolate placeholder:text-chocolate/45 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
                    />
                  </div>
                )}
              </div>

              {/* Pickup Date & Time */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pickup-date"
                    className="flex items-center gap-1.5 text-sm font-semibold text-forest"
                  >
                    <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
                    Pickup date <span className="text-burgundy">*</span>
                  </label>
                  <input
                    id="pickup-date"
                    type="date"
                    min={todayStr}
                    value={pickupDate}
                    onChange={(e) => {
                      setPickupDate(e.target.value);
                      setErrors((prev) => ({ ...prev, pickupDate: undefined }));
                    }}
                    className="mt-2 min-h-[46px] w-full rounded-xl border border-chocolate/20 bg-ivory px-3.5 py-2.5 text-base text-chocolate focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
                  />
                  {errors.pickupDate && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-burgundy">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.pickupDate}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="pickup-time"
                      className="flex items-center gap-1.5 text-sm font-semibold text-forest"
                    >
                      <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
                      Pickup time <span className="text-burgundy">*</span>
                    </label>
                    {formattedTime12 && (
                      <span className="rounded-full bg-pistachio-soft px-2.5 py-0.5 text-xs font-semibold text-forest">
                        {formattedTime12}
                      </span>
                    )}
                  </div>
                  <input
                    id="pickup-time"
                    type="time"
                    value={pickupTime}
                    onChange={(e) => {
                      setPickupTime(e.target.value);
                      setErrors((prev) => ({ ...prev, pickupTime: undefined }));
                    }}
                    className="mt-2 min-h-[46px] w-full rounded-xl border border-chocolate/20 bg-ivory px-3.5 py-2.5 text-base text-chocolate focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
                  />
                  {errors.pickupTime && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-burgundy">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.pickupTime}
                    </p>
                  )}
                </div>
              </div>

              {/* Message on cake */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="cake-message"
                    className="text-sm font-semibold text-forest"
                  >
                    Message on cake <span className="text-burgundy">*</span>
                  </label>
                  <span
                    className={`text-xs font-medium ${
                      cakeMessage.length >= 45 ? 'text-burgundy' : 'text-chocolate/60'
                    }`}
                  >
                    {cakeMessage.length}/50
                  </span>
                </div>
                <input
                  id="cake-message"
                  type="text"
                  maxLength={50}
                  value={cakeMessage}
                  onChange={(e) => {
                    setCakeMessage(e.target.value);
                    setErrors((prev) => ({ ...prev, cakeMessage: undefined }));
                  }}
                  placeholder="Example: Happy Birthday Aarav"
                  className="mt-2 min-h-[46px] w-full rounded-xl border border-chocolate/20 bg-ivory px-4 py-2.5 text-base text-chocolate placeholder:text-chocolate/45 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
                {errors.cakeMessage && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-burgundy">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.cakeMessage}
                  </p>
                )}
              </div>

              {/* Additional notes */}
              <div className="mt-6">
                <label
                  htmlFor="additional-notes"
                  className="text-sm font-semibold text-forest"
                >
                  Additional notes{' '}
                  <span className="font-normal text-chocolate/60">(Optional)</span>
                </label>
                <textarea
                  id="additional-notes"
                  rows={3}
                  maxLength={250}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mention eggless preference, decoration ideas, colour theme, or reference requests..."
                  className="mt-2 w-full rounded-xl border border-chocolate/20 bg-ivory px-4 py-3 text-base text-chocolate placeholder:text-chocolate/45 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
              </div>

              {/* Form CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-forest px-6 py-3 text-base font-medium text-ivory shadow-sm transition-all hover:bg-forest-soft active:scale-[0.98]"
                >
                  Preview Enquiry
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-chocolate/20 bg-ivory px-6 py-3 text-sm font-medium text-chocolate transition-colors hover:bg-ivory-deep"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Reset
                </button>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-chocolate/70">
                Note: Previewing an enquiry does not confirm availability for your
                selected date, time, flavour, or customization. Final price and
                availability are confirmed by Vrundavan Bakery.
              </p>
            </form>

            {/* WhatsApp Message Preview */}
            {generatedMessage && (
              <WhatsAppPreview
                message={generatedMessage}
                onEdit={handleEditEnquiry}
                onCopy={handleCopy}
                copied={copied}
                previewRef={previewRef}
              />
            )}
          </div>
        </div>
      </div>

      {/* Copy Success Toast */}
      <AnimatePresence>
        {toastVisible && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-gold/40 bg-forest px-5 py-3 text-sm font-medium text-ivory shadow-elevated md:bottom-8"
          >
            <CheckCircle2 className="h-4 w-4 text-gold-soft" aria-hidden="true" />
            <span>Enquiry copied successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
