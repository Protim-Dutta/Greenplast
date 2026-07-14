# GREENPLAST INDIA — PRD

## Problem Statement
Build a premium marketing website for GREENPLAST INDIA (manufacturer of uPVC Windows & Doors, tagline "Brighter the Windows, Brighter the Homes"), taking reference from Fenesta. Green + blue palette matching the logo. Award-worthy, motion-heavy design. Recreate all pages seen on indiagreenplast.com.

## Stack / Architecture
- Frontend: React 19 + CRA/craco, Tailwind, shadcn/ui, framer-motion (motion), lenis (smooth scroll), sonner (toasts), lucide-react icons.
- Backend: FastAPI + Motor/MongoDB. All routes under /api.
- Fonts: Cabinet Grotesk (display), Cormorant Garamond (editorial), Manrope (body).

## Contact (real data)
Phone +91-9695544445 · Email sales@indiagreenplast.com · Address: GREENPLAST INDIA, C/o JB Oil Industries, Hardoi Road, Sitapur — 261001, UP.

## Pages (implemented)
Home (kinetic parallax hero, marquee, welcome+stats, numbered manifesto, product bento, benefits, enquiry CTA), About Us (JB Group, Mission & Vision, uPVC & its Benefits, Why Greenplast, Certifications), Services, Products (uPVC Windows, uPVC Doors, Glass Options, Color Options), Gallery (bento), Clientele, Contact (cards + form + map).

## Backend API
- POST /api/enquiries {name,email,phone,city?,message,product?} -> saves to Mongo `enquiries`
- GET /api/enquiries -> list, newest first

## Status (2026)
- MVP complete. Testing agent: 100% backend + 100% frontend, no bugs.

## Backlog / Next
- P1: Email/WhatsApp notification on new enquiry (Resend integration).
- P1: Admin leads dashboard to view/export enquiries.
- P2: Individual product detail pages + downloadable brochure/spec PDFs.
- P2: Real project photography + testimonials/client logos.
- P2: SEO metadata per route, sitemap, structured data.
