import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Pencil, MessageCircle } from 'lucide-react';
import { BAKERY_CONFIG } from '../config/bakery';

export default function WhatsAppPreview({
  message,
  onEdit,
  onCopy,
  copied,
  previewRef,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={previewRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-10 overflow-hidden rounded-3xl border border-forest/20 bg-ivory shadow-elevated"
      role="region"
      aria-label="WhatsApp Enquiry Preview"
    >
      {/* WhatsApp-style header (no fake phone number) */}
      <div className="flex items-center justify-between bg-forest px-5 py-4 text-ivory sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pistachio/25 text-gold-soft">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-serif text-base font-semibold leading-tight">
              {BAKERY_CONFIG.name}
            </p>
            <p className="text-xs text-ivory/75">
              WhatsApp Enquiry Preview • Ready to copy
            </p>
          </div>
        </div>
        <span className="rounded-full border border-ivory/20 bg-ivory/10 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-ivory/90">
          Preview
        </span>
      </div>

      {/* Chat canvas */}
      <div className="bg-[#EFEAE2] bg-natural-grain p-4 sm:p-7">
        <div className="ml-auto max-w-lg rounded-2xl rounded-tr-sm border border-black/5 bg-[#D9FDD3] p-4 text-[#111B21] shadow-sm sm:p-5">
          <pre className="whitespace-pre-wrap break-words font-sans text-[15px] leading-relaxed">
            {message}
          </pre>
          <div className="mt-2 flex items-center justify-end gap-1 text-[11px] text-[#54656F]">
            <span>Draft enquiry</span>
            <span aria-hidden="true">✓✓</span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-chocolate/75">
            {BAKERY_CONFIG.whatsapp.enabled && BAKERY_CONFIG.whatsapp.phoneNumber
              ? 'WhatsApp sending is active.'
              : 'Direct WhatsApp sending activates once the bakery confirms its official number.'}
          </p>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-chocolate/25 bg-ivory px-5 py-2.5 text-sm font-medium text-chocolate transition-colors hover:bg-ivory-deep"
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
              Edit Enquiry
            </button>
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-ivory shadow-sm transition-all hover:bg-forest-soft active:scale-[0.98]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-gold-soft" aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy Message
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
