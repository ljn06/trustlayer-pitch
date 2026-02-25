# Pitch Website Design — ZK Trust Verification for Dating Platforms

**Date**: 2026-02-26
**Status**: Approved
**Tech Stack**: Next.js + Tailwind CSS
**UI Style**: Maximalism / Dopamine (per prompt.md design system)
**Language**: All English

---

## Overview

A multi-page investor pitch website for a B2B SaaS trust verification system built on blockchain and zero-knowledge proofs, targeting dating/social platforms. The site must:

1. Communicate the pain points of existing dating apps
2. Showcase the product's unique value (Trust Gateway + Reality Oracle)
3. Follow the Maximalism/Dopamine design system defined in prompt.md

---

## Site Architecture (4 Pages)

### Navigation
- Fixed header with logo + nav links: Home / Problem / Solution / About
- Maximalism styling: bold border-bottom, accent-colored active state, glow effects
- Mobile: hamburger menu with full-screen overlay

---

## Page 1: Home

**Goal**: In 30 seconds, convey what this is, how big the market is, and why it matters.

### Section 1.1 — Hero (full viewport height)
- **Headline**: "Trust, Verified. Privacy, Preserved."
  - Typography: text-8xl, font-black, triple text-shadow, uppercase
- **Subheadline**: "The blockchain-powered trust infrastructure for dating platforms"
  - Typography: text-2xl, text-white/80
- **Background**: Deep cosmic (#0D0D1A) + gradient mesh (magenta/cyan/purple radials) + floating decorative shapes (lock icons, heart icons, chain links, sparkles)
- **CTAs**: Two pill buttons
  - Primary: "Explore the Problem" → /problem
  - Secondary (dashed outline): "See Our Solution" → /solution
- **Bottom stats bar**: 3 stat cards in a row
  - "$19B Global Dating Market" — Magenta accent
  - "400M Singles in China" — Cyan accent
  - "60% Fear Fake Profiles" — Yellow accent

### Section 1.2 — Value Proposition
- **3-column broken grid** with vertical offsets
- Cards (color rotation):
  1. **Trust Gateway** — "Import real-world reputation via zero-knowledge proofs" (Cyan)
  2. **Reality Oracle** — "Verify offline behavior through game-theory mechanics" (Orange)
  3. **Cross-Platform Portability** — "One trust score, every dating app" (Purple)
- Each card: icon + title + one-sentence description
- CTA: "Dive Into Our Solution" → /solution

### Section 1.3 — Social Proof / Traction
- Milestone chips: "15 User Interviews" / "Competitive Analysis Complete" / "MVP In Development"
- NTU + Singapore Web3 ecosystem badge/mention
- Accent: Magenta primary

---

## Page 2: Problem

**Goal**: Make investors feel the severity of the trust crisis and why existing solutions fail.

### Section 2.1 — Hero
- **Headline**: "The Trust Crisis in Online Dating"
  - Triple text-shadow, text-7xl
- **Subheadline**: "Billions of users. Zero verifiable trust."

### Section 2.2 — Pain Points Grid (Broken grid, 4 cards)
Cards with color rotation, mixed border styles (solid/dashed), emoji decorations:

1. **Intent Mismatch** (Magenta, border-dashed)
   - "Platforms don't separate users seeking long-term relationships from those seeking hookups. Serious users waste time on mismatched intentions."

2. **Fake Profiles & Catfishing** (Cyan, border-solid)
   - "60% of users worry about fake profiles. Traditional verification proves identity, not character."

3. **Credential ≠ Character** (Yellow, border-dashed)
   - "Apps like Ivy Love verify diplomas, but a degree doesn't prove you're a good partner. Title-based trust is shallow trust."

4. **No Reputation Portability** (Orange, border-solid)
   - "Your positive dating history on one app is invisible on another. Every new platform resets you to zero."

### Section 2.3 — Failed Solutions Comparison
- Two-column layout: "What Exists Today" vs "What's Still Missing"
- Items:
  - ID Verification → Proves identity, not intent
  - Diploma Badges (Ivy Love) → Credential ≠ character
  - Self-Reported Bios → Unverifiable claims
  - Platform-Specific Ratings → Non-portable, gameable
- Visual: strikethrough or muted treatment on "exists" side

### Section 2.4 — Market Opportunity
- Large stat cards (each different accent color):
  - "$19B" — Global dating app market
  - "400M" — Singles in China alone
  - "60%" — Users concerned about fake profiles
  - "45%" — Fraud reduction platforms will pay for

---

## Page 3: Solution

**Goal**: Showcase the two core technical modules and how the product works.

### Section 3.1 — Hero
- **Headline**: "Two Engines. One Trust Layer."
- **Subheadline**: "We don't just verify who you are — we prove how you date."

### Section 3.2 — Module 1: Trust Gateway
- **Label badge**: "SOLVING THE COLD START PROBLEM"
- **Title**: "Import Your Real-World Reputation"
- **Description**: Via zkTLS technology, users import Web2 reputation (LinkedIn tenure, credit scores, social account age) as zero-knowledge proofs — no raw data exposed.
- **Primary color**: Cyan (#00F5D4)
- **3 feature cards**:
  1. **Career Stability Proof** — "Prove 3+ years employed without revealing your company"
  2. **Credit & Lifestyle Proof** — "Verify financial stability without exposing balances"
  3. **Social Authenticity Proof** — "Show 5-year-old accounts to filter out bots"
- **Icon theme**: Shield / Lock

### Section 3.3 — Module 2: Reality Oracle
- **Label badge**: "SOLVING THE ORACLE PROBLEM"
- **Title**: "Bridge the Gap Between Online and Offline"
- **Description**: Double-blind Commit-Reveal feedback + ZK co-location proof ensures on-chain trust scores reflect real-world behavior.
- **Primary color**: Orange (#FF6B35)
- **3 feature cards**:
  1. **Double-Blind Attestation** — "Both parties submit sealed feedback. No retaliation, only truth."
  2. **ZK Proof of Co-location** — "Bluetooth handshake proves you actually met in person."
  3. **Prediction Market Signals** — "Repeated flags from different users trigger circuit breakers."
- **Icon theme**: Eye / Radar

### Section 3.4 — How It Works (Horizontal flow)
- 4 steps with icons and single-sentence descriptions:
  1. User Joins → Imports Web2 Reputation
  2. Gets Initial Trust Score (non-zero)
  3. Dates & Both Parties Rate (double-blind)
  4. Trust Score Grows & Becomes Portable
- Connected by animated arrows/lines

### Section 3.5 — B2B Integration
- **Title**: "Plug Trust Into Any Platform"
- Emphasis on API/SaaS model: one-line integration, compatible with Tantan, Soul, Momo, and more
- CTA: "Get in Touch" → /about#contact

---

## Page 4: About

**Goal**: Establish founder credibility, show execution progress, and provide contact form.

### Section 4.1 — Hero
- **Headline**: "Built by Founders Who Lived the Problem"
- **Subheadline**: "From dating app power users to trust infrastructure builders."

### Section 4.2 — Founder Profile
- **Name**: Keman Mei
- **Photo**: Placeholder area for headshot
- **Key credentials**:
  - NTU Master of Science in Entrepreneurship & Innovation
  - Serial entrepreneur — 2 companies founded
  - Shenzhen Youth Media: AI-powered ed-tech, 100K+ RMB revenue, successful exit via transfer
  - Kongdun Technology: Blockchain security firm, 1.1M+ RMB in contracts, Baidu XuperChain collaboration
- **Visual**: Large card with accent border, stacked shadow, background decoration

### Section 4.3 — Traction & Milestones (Timeline)
- Milestone items with status indicators:
  - ✅ 15 user interviews completed
  - ✅ Competitive analysis (Hicky, Viola.AI benchmarked)
  - 🔄 MVP: Smart contract & ZKP prototype (3-month target)
  - 🎯 Pilot partnership with 1-2 mid-tier platforms (Soul, Cheng)
  - 🎯 Seed round funding for 6-month runway

### Section 4.4 — Why Singapore & NTU
- 2-3 advantage cards:
  - Singapore Web3 regulatory clarity & ecosystem
  - NTU entrepreneurship network & industry connections
  - Gateway to Southeast Asian dating market expansion

### Section 4.5 — Contact Form
- **Title**: "Let's Build Trust Together"
- **Fields**: Name / Email / Company / Message
- **CTA button**: "Book a Demo" — gradient background, clashing border, glow effect
- **Styling**: Thick-bordered inputs, neon glow focus states, gradient submit button per Maximalism system

---

## Global Design Rules (from prompt.md)

- **Dark mode foundation**: #0D0D1A background throughout
- **5 accent colors** rotating per section: Magenta (#FF3AF2), Cyan (#00F5D4), Yellow (#FFE600), Orange (#FF6B35), Purple (#7B2FFF)
- **Typography**: Outfit (headings), DM Sans (body), aggressive sizing (hero: text-7xl to text-9xl)
- **Text shadows**: Triple/mega stack on headlines, double on subheadings
- **Borders**: border-4 minimum, accent colors that clash with backgrounds, mixed solid/dashed
- **Shadows**: Multi-layered (glow + hard stacked), never single-layer
- **Patterns**: 2-3 overlapping per section (dots, stripes, checker, gradient mesh)
- **Floating decorations**: 5-10 animated shapes per section (sparkles, emoji, geometric shapes)
- **Animations**: float, wiggle, pulse-glow, gradient-shift, spin-slow
- **Broken grid**: Vertical offsets, slight rotations, asymmetric positioning
- **Accessibility**: WCAG AA contrast, prefers-reduced-motion support, aria-hidden on decorative elements
- **Responsive**: Mobile maintains Maximalism aesthetic (stacked, not simplified)
