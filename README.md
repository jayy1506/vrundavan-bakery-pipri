# Vrundavan Bakery — Storefront Concept

![React](https://img.shields.io/badge/React-3776AB) ![Vite](https://img.shields.io/badge/Vite-009688) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-646CFF)

**Mobile-first cake catalogue and custom enquiry preview**

[Source](src/)

---

A modern, mobile-first bakery storefront and custom cake enquiry preview built for **Vrundavan Bakery, Pipri, Wardha**.

> **Note:** This is a **Sample Preview** website demonstration. Cake visuals are illustrative, and custom cake prices and availability are confirmed directly by the bakery. Regular cake orders remain routed to Vrundavan Bakery's official Swiggy listing.

## Features

- **Cinematic 3D Hero Section**: Layered Rasmalai Cake showcase with pointer-based desktop parallax, subtle breathing animation, floating pistachio & saffron accents, and `prefers-reduced-motion` support.
- **Featured Cake Catalogue**: Interactive 3D tilt cards for **Rasmalai Cake**, **Black Forest Cake**, and **Chocolate Truffle Cake** with direct **Customize** pre-selection and **View on Swiggy** links.
- **Interactive Cake Customization Studio**:
  - Live Cake Preview that updates flavour artwork, background palette, weight scale, and decorative cake-message plaque in real time.
  - Quick Enquiry Form with selectable weight pills (`500 g`, `1 kg`, `2 kg`, `Custom weight`), past-date prevention, 12-hour pickup time display, 50-character message counter, and optional notes.
  - **Try Sample Enquiry** one-click demo that populates a complete Saturday 6:00 PM Rasmalai enquiry and scrolls to the preview.
- **WhatsApp Message Preview**: Generates a structured enquiry message ready to copy via the Clipboard API (with legacy fallback) and displays a confirmation toast. No fake WhatsApp number is used.
- **Mobile-First & Accessible**: Safe-area-aware sticky mobile CTA, collapsible mobile menu, 44×44px minimum tap targets, and zero horizontal overflow.

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Local Setup

```bash
npm install
npm run dev
```

### Run Unit Tests

```bash
node --test src/utils/enquiry.test.mjs
```

### Production Build

```bash
npm run build
npm run preview
```

## Activating WhatsApp Integration Later

WhatsApp sending is intentionally disabled until Vrundavan Bakery confirms its official WhatsApp Business number.

To enable it later:

1. Open `src/config/bakery.js`.
2. Update `BAKERY_CONFIG.whatsapp`:
   ```js
   whatsapp: {
     enabled: true,
     phoneNumber: '91XXXXXXXXXX', // Country code + 10-digit number, no '+' or spaces
   }
   ```
3. In `src/components/WhatsAppPreview.jsx`, add an action button that opens:
   `https://wa.me/${BAKERY_CONFIG.whatsapp.phoneNumber}?text=${encodeURIComponent(message)}`
   with `target="_blank" rel="noopener noreferrer"`.
4. Rebuild and redeploy (`npm run build`).

---

Maintained by [Jay Thakre](https://github.com/jayy1506).
