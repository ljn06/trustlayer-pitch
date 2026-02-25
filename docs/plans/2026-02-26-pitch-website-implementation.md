# ZK Trust Dating Pitch Website — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a 4-page investor pitch website (Home/Problem/Solution/About) for a blockchain+ZKP dating trust verification product, using the Maximalism/Dopamine design system.

**Architecture:** Next.js 15 App Router with Tailwind CSS v4. Shared layout with fixed navigation header. Reusable UI components (Button, Card, FloatingShapes, PatternOverlay, StatCard, SectionHero) built first, then composed into page-specific sections. No backend — contact form uses client-side state with a placeholder submit handler.

**Tech Stack:** Next.js 15 (App Router), Tailwind CSS v4, TypeScript, Lucide React (icons), Google Fonts (Outfit, DM Sans), class-variance-authority (CVA), clsx + tailwind-merge via cn() utility.

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json` (via npx)
- Create: `src/app/layout.tsx`
- Create: `src/app/globals.css`
- Create: `tailwind.config.ts`
- Create: `src/lib/utils.ts`
- Create: `src/lib/constants.ts`

**Step 1: Initialize Next.js project**

Run:
```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --no-turbopack
```
Expected: Project scaffolded with `src/app/` structure.

When prompted, accept defaults. If it asks about overwriting existing files, say yes.

**Step 2: Install additional dependencies**

Run:
```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
npm install lucide-react class-variance-authority clsx tailwind-merge
```
Expected: 4 packages added.

**Step 3: Create cn() utility**

Create `src/lib/utils.ts`:
```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Step 4: Create design constants**

Create `src/lib/constants.ts`:
```typescript
export const ACCENT_COLORS = [
  { name: "magenta", hex: "#FF3AF2", rgb: "255, 58, 242" },
  { name: "cyan", hex: "#00F5D4", rgb: "0, 245, 212" },
  { name: "yellow", hex: "#FFE600", rgb: "255, 230, 0" },
  { name: "orange", hex: "#FF6B35", rgb: "255, 107, 53" },
  { name: "purple", hex: "#7B2FFF", rgb: "123, 47, 255" },
] as const;

export const COLORS = {
  background: "#0D0D1A",
  foreground: "#FFFFFF",
  muted: "#2D1B4E",
  accent: "#FF3AF2",
  secondary: "#00F5D4",
  tertiary: "#FFE600",
  quaternary: "#FF6B35",
  quinary: "#7B2FFF",
} as const;

export function getAccentColor(index: number) {
  return ACCENT_COLORS[index % ACCENT_COLORS.length];
}

export function getClashingBorder(accentIndex: number) {
  // Return a color 2 positions away for maximum clash
  return ACCENT_COLORS[(accentIndex + 2) % ACCENT_COLORS.length];
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Problem", href: "/problem" },
  { label: "Solution", href: "/solution" },
  { label: "About", href: "/about" },
] as const;
```

**Step 5: Set up global CSS with design tokens, patterns, and animations**

Replace `src/app/globals.css` with:
```css
@import "tailwindcss";

@theme {
  --color-max-bg: #0D0D1A;
  --color-max-fg: #FFFFFF;
  --color-max-muted: #2D1B4E;
  --color-max-accent: #FF3AF2;
  --color-max-secondary: #00F5D4;
  --color-max-tertiary: #FFE600;
  --color-max-quaternary: #FF6B35;
  --color-max-quinary: #7B2FFF;

  --font-heading: "Outfit", sans-serif;
  --font-body: "DM Sans", sans-serif;

  --animate-float: float 6s ease-in-out infinite;
  --animate-float-reverse: float-reverse 5s ease-in-out infinite;
  --animate-pulse-glow: pulse-glow 2s ease-in-out infinite;
  --animate-gradient-shift: gradient-shift 4s ease infinite;
  --animate-spin-slow: spin-slow 20s linear infinite;
  --animate-wiggle: wiggle 1s ease-in-out infinite;
  --animate-bounce-subtle: bounce-subtle 2s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

@keyframes float-reverse {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(20px) rotate(-5deg); }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(255, 58, 242, 0.5); }
  50% { box-shadow: 0 0 40px rgba(255, 58, 242, 0.8), 0 0 60px rgba(0, 245, 212, 0.5); }
}

@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes wiggle {
  0%, 100% { transform: rotate(-3deg); }
  50% { transform: rotate(3deg); }
}

@keyframes bounce-subtle {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.15s !important;
  }
}

/* Global base patterns */
body {
  background-color: #0D0D1A;
  color: #FFFFFF;
  font-family: var(--font-body);
}

/* Text shadow utilities */
.text-shadow-single {
  text-shadow: 2px 2px 0px #7B2FFF;
}
.text-shadow-double {
  text-shadow: 2px 2px 0px #7B2FFF, 4px 4px 0px #FF3AF2;
}
.text-shadow-triple {
  text-shadow: 2px 2px 0px #7B2FFF, 4px 4px 0px #FF3AF2, 6px 6px 0px #00F5D4;
}
.text-shadow-mega {
  text-shadow: 4px 4px 0px #7B2FFF, 8px 8px 0px #FF3AF2, 12px 12px 0px #00F5D4;
}

/* Gradient text utility */
.gradient-text {
  background: linear-gradient(90deg, #FF3AF2, #00F5D4, #FFE600, #FF3AF2);
  background-size: 300% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradient-shift 4s ease infinite;
}

/* Pattern utilities */
.pattern-dots {
  background-image: radial-gradient(circle, rgba(255, 58, 242, 0.15) 1px, transparent 1px);
  background-size: 24px 24px;
}
.pattern-stripes {
  background-image: repeating-linear-gradient(
    45deg,
    transparent,
    transparent 10px,
    rgba(255, 230, 0, 0.06) 10px,
    rgba(255, 230, 0, 0.06) 20px
  );
}
.pattern-checker {
  background-image: conic-gradient(
    from 90deg at 1px 1px,
    transparent 90deg,
    rgba(0, 245, 212, 0.04) 0
  );
  background-size: 40px 40px;
}
.pattern-mesh {
  background:
    radial-gradient(ellipse at 20% 30%, rgba(255, 58, 242, 0.12) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 70%, rgba(0, 245, 212, 0.12) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 50%, rgba(123, 47, 255, 0.08) 0%, transparent 60%);
}

/* Shadow utilities */
.shadow-multi {
  box-shadow: 8px 8px 0 #FFE600, 16px 16px 0 #FF3AF2;
}
.shadow-multi-lg {
  box-shadow: 12px 12px 0 #00F5D4, 24px 24px 0 #FF3AF2, 36px 36px 0 #FFE600;
}
.glow-accent {
  box-shadow: 0 0 20px rgba(255, 58, 242, 0.5), 0 0 40px rgba(0, 245, 212, 0.3);
}
.glow-accent-lg {
  box-shadow: 0 0 40px rgba(255, 58, 242, 0.6), 0 0 80px rgba(255, 230, 0, 0.4), 0 0 120px rgba(123, 47, 255, 0.3);
}
```

**Step 6: Set up root layout with Google Fonts**

Replace `src/app/layout.tsx` with:
```tsx
import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "TrustLayer — Blockchain Trust Infrastructure for Dating",
  description:
    "Zero-knowledge proof powered trust verification for dating platforms. Verify character, not just credentials.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="bg-max-bg text-max-fg font-body antialiased">
        {children}
      </body>
    </html>
  );
}
```

**Step 7: Verify project runs**

Run:
```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
npm run dev
```
Expected: Server starts at localhost:3000, page renders with dark background.

**Step 8: Commit**

```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
git add -A
git commit -m "feat: scaffold Next.js project with Maximalism design tokens and utilities"
```

---

## Task 2: Reusable UI Components

**Files:**
- Create: `src/components/ui/button.tsx`
- Create: `src/components/ui/card.tsx`
- Create: `src/components/ui/section-hero.tsx`
- Create: `src/components/ui/stat-card.tsx`
- Create: `src/components/ui/floating-shapes.tsx`
- Create: `src/components/ui/pattern-overlay.tsx`
- Create: `src/components/ui/badge-label.tsx`

**Step 1: Create Button component with 4 variants**

Create `src/components/ui/button.tsx`:
```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-heading font-black uppercase tracking-widest transition-all duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-offset-4 disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#FF3AF2] via-[#7B2FFF] to-[#00F5D4] border-4 border-[#FFE600] rounded-full text-white glow-accent hover:scale-110 hover:shadow-[0_0_30px_rgba(255,58,242,0.7),0_0_60px_rgba(0,245,212,0.5)] active:scale-95 focus:ring-[#FF3AF2] focus:ring-offset-[#00F5D4]",
        secondary:
          "bg-transparent border-4 border-dashed border-[#00F5D4] rounded-full text-white hover:bg-[#00F5D4] hover:border-solid hover:text-[#0D0D1A] hover:scale-105 active:scale-95 focus:ring-[#00F5D4] focus:ring-offset-[#FF3AF2]",
        outline:
          "bg-[#2D1B4E]/50 border-4 border-[#FF3AF2] rounded-full text-white shadow-multi hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0_#FFE600,20px_20px_0_#FF3AF2] active:translate-x-0 active:translate-y-0 active:shadow-none focus:ring-[#FFE600] focus:ring-offset-[#7B2FFF]",
        ghost:
          "bg-transparent rounded-full text-white underline decoration-[#FF3AF2] decoration-4 underline-offset-8 hover:bg-[#2D1B4E]/30 hover:scale-105 active:scale-95 focus:ring-[#7B2FFF] focus:ring-offset-[#FF3AF2]",
      },
      size: {
        default: "h-14 px-10 text-base",
        lg: "h-16 px-12 text-lg",
        sm: "h-10 px-6 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
```

**Step 2: Create Card component with composable parts**

Create `src/components/ui/card.tsx`:
```tsx
import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  accentColor?: string;
  borderStyle?: "solid" | "dashed" | "dotted" | "double";
  rotation?: string;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      accentColor = "#FF3AF2",
      borderStyle = "solid",
      rotation = "",
      ...props
    },
    ref
  ) => {
    const borderStyleClass =
      borderStyle === "dashed"
        ? "border-dashed"
        : borderStyle === "dotted"
          ? "border-dotted"
          : borderStyle === "double"
            ? "border-double"
            : "";

    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-3xl border-4 bg-[#2D1B4E]/80 backdrop-blur-sm p-8 transition-all duration-300 ease-out hover:scale-[1.02]",
          borderStyleClass,
          rotation,
          className
        )}
        style={{
          borderColor: accentColor,
          boxShadow: `8px 8px 0 ${accentColor}40, 16px 16px 0 ${accentColor}20`,
        }}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("mb-4", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "font-heading text-2xl font-black uppercase tracking-tight text-shadow-single",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-lg text-white/80 leading-relaxed", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("space-y-4", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardDescription, CardContent };
```

**Step 3: Create SectionHero component**

Create `src/components/ui/section-hero.tsx`:
```tsx
import { cn } from "@/lib/utils";

interface SectionHeroProps {
  headline: string;
  subheadline: string;
  accentColor?: string;
  useGradientText?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function SectionHero({
  headline,
  subheadline,
  useGradientText = false,
  className,
  children,
}: SectionHeroProps) {
  return (
    <section
      className={cn(
        "relative py-24 md:py-32 px-6 md:px-8 overflow-hidden",
        className
      )}
    >
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <h1
          className={cn(
            "font-heading text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none mb-6",
            useGradientText ? "gradient-text" : "text-shadow-triple"
          )}
        >
          {headline}
        </h1>
        <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed text-shadow-single">
          {subheadline}
        </p>
        {children}
      </div>
    </section>
  );
}
```

**Step 4: Create StatCard component**

Create `src/components/ui/stat-card.tsx`:
```tsx
import { cn } from "@/lib/utils";

interface StatCardProps {
  value: string;
  label: string;
  accentColor: string;
  className?: string;
}

export function StatCard({
  value,
  label,
  accentColor,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-3xl border-4 bg-[#2D1B4E]/80 backdrop-blur-sm p-8 text-center transition-all duration-300 hover:scale-105",
        className
      )}
      style={{
        borderColor: accentColor,
        boxShadow: `0 0 20px ${accentColor}50, 8px 8px 0 ${accentColor}30`,
      }}
    >
      <div
        className="font-heading text-5xl md:text-6xl font-black tracking-tighter leading-none mb-2 text-shadow-double"
        style={{ color: accentColor }}
      >
        {value}
      </div>
      <div className="text-lg font-bold uppercase tracking-widest text-white/80">
        {label}
      </div>
    </div>
  );
}
```

**Step 5: Create FloatingShapes component**

Create `src/components/ui/floating-shapes.tsx`:
```tsx
"use client";

import {
  Sparkles,
  Star,
  Heart,
  Lock,
  Link,
  Shield,
  Zap,
  Circle,
} from "lucide-react";
import { ACCENT_COLORS } from "@/lib/constants";

interface Shape {
  icon: "sparkles" | "star" | "heart" | "lock" | "link" | "shield" | "zap" | "circle";
  top: string;
  left: string;
  size: number;
  colorIndex: number;
  animation: "animate-float" | "animate-float-reverse" | "animate-wiggle" | "animate-bounce-subtle" | "animate-spin-slow";
  delay?: string;
}

const iconMap = {
  sparkles: Sparkles,
  star: Star,
  heart: Heart,
  lock: Lock,
  link: Link,
  shield: Shield,
  zap: Zap,
  circle: Circle,
};

interface FloatingShapesProps {
  shapes: Shape[];
}

export function FloatingShapes({ shapes }: FloatingShapesProps) {
  return (
    <>
      {shapes.map((shape, i) => {
        const Icon = iconMap[shape.icon];
        const color = ACCENT_COLORS[shape.colorIndex % ACCENT_COLORS.length];
        return (
          <div
            key={i}
            className={`absolute ${shape.animation} pointer-events-none z-30 will-change-transform`}
            style={{
              top: shape.top,
              left: shape.left,
              animationDelay: shape.delay || "0s",
            }}
            aria-hidden="true"
          >
            <Icon
              size={shape.size}
              color={color.hex}
              strokeWidth={2.5}
              className="opacity-60"
            />
          </div>
        );
      })}
    </>
  );
}
```

**Step 6: Create PatternOverlay component**

Create `src/components/ui/pattern-overlay.tsx`:
```tsx
import { cn } from "@/lib/utils";

interface PatternOverlayProps {
  patterns?: ("dots" | "stripes" | "checker" | "mesh")[];
  className?: string;
}

export function PatternOverlay({
  patterns = ["dots", "stripes"],
  className,
}: PatternOverlayProps) {
  return (
    <div
      className={cn("absolute inset-0 pointer-events-none z-0", className)}
      aria-hidden="true"
    >
      {patterns.map((pattern) => (
        <div
          key={pattern}
          className={cn("absolute inset-0", `pattern-${pattern}`)}
        />
      ))}
    </div>
  );
}
```

**Step 7: Create BadgeLabel component**

Create `src/components/ui/badge-label.tsx`:
```tsx
import { cn } from "@/lib/utils";

interface BadgeLabelProps {
  text: string;
  accentColor?: string;
  className?: string;
}

export function BadgeLabel({
  text,
  accentColor = "#FF3AF2",
  className,
}: BadgeLabelProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full border-4 px-6 py-2 font-heading text-sm font-bold uppercase tracking-widest",
        className
      )}
      style={{
        borderColor: accentColor,
        color: accentColor,
        backgroundColor: `${accentColor}15`,
      }}
    >
      {text}
    </span>
  );
}
```

**Step 8: Commit**

```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
git add src/components/
git commit -m "feat: add reusable Maximalism UI components (Button, Card, StatCard, FloatingShapes, etc.)"
```

---

## Task 3: Navigation Header & Layout Shell

**Files:**
- Create: `src/components/layout/header.tsx`
- Create: `src/components/layout/footer.tsx`
- Modify: `src/app/layout.tsx`

**Step 1: Create Header with fixed nav and mobile menu**

Create `src/components/layout/header.tsx`:
```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, ACCENT_COLORS } from "@/lib/constants";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b-4 border-[#FF3AF2] bg-[#0D0D1A]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <Link
          href="/"
          className="font-heading text-2xl font-black uppercase tracking-tighter text-shadow-single"
        >
          <span className="text-[#FF3AF2]">Trust</span>
          <span className="text-[#00F5D4]">Layer</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {NAV_LINKS.map((link, i) => {
            const isActive = pathname === link.href;
            const color = ACCENT_COLORS[i % ACCENT_COLORS.length];
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-5 py-2 rounded-full font-heading text-sm font-bold uppercase tracking-widest transition-all duration-300 border-2",
                  isActive
                    ? "border-solid scale-105"
                    : "border-transparent hover:scale-105"
                )}
                style={
                  isActive
                    ? {
                        borderColor: color.hex,
                        color: color.hex,
                        backgroundColor: `${color.hex}15`,
                        boxShadow: `0 0 15px ${color.hex}40`,
                      }
                    : { color: "#FFFFFF" }
                }
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = color.hex;
                    e.currentTarget.style.borderColor = color.hex;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "#FFFFFF";
                    e.currentTarget.style.borderColor = "transparent";
                  }
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-20 bg-[#0D0D1A]/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center gap-8">
          {NAV_LINKS.map((link, i) => {
            const color = ACCENT_COLORS[i % ACCENT_COLORS.length];
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-heading text-4xl font-black uppercase tracking-tighter transition-all duration-300 hover:scale-110"
                style={{ color: color.hex }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
```

**Step 2: Create Footer**

Create `src/components/layout/footer.tsx`:
```tsx
import { ACCENT_COLORS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative border-t-4 border-[#7B2FFF] bg-[#0D0D1A] py-12 px-6 md:px-8">
      <div className="max-w-7xl mx-auto text-center space-y-4">
        <p className="font-heading text-lg font-bold uppercase tracking-widest">
          <span style={{ color: ACCENT_COLORS[0].hex }}>Trust</span>
          <span style={{ color: ACCENT_COLORS[1].hex }}>Layer</span>
          <span className="text-white/60 ml-2">© 2026</span>
        </p>
        <p className="text-white/40 text-sm">
          Built with blockchain. Powered by zero-knowledge proofs.
        </p>
      </div>
    </footer>
  );
}
```

**Step 3: Update layout.tsx to include Header and Footer**

Modify `src/app/layout.tsx` — wrap `{children}` with the layout components:
```tsx
import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "TrustLayer — Blockchain Trust Infrastructure for Dating",
  description:
    "Zero-knowledge proof powered trust verification for dating platforms. Verify character, not just credentials.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="bg-max-bg text-max-fg font-body antialiased">
        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

**Step 4: Verify navigation renders**

Run: `npm run dev` and check localhost:3000. Header should be visible, fixed, with nav links.

**Step 5: Commit**

```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
git add src/components/layout/ src/app/layout.tsx
git commit -m "feat: add Header with mobile menu and Footer layout components"
```

---

## Task 4: Home Page

**Files:**
- Create: `src/app/page.tsx`

**Step 1: Build the Home page with Hero, Value Proposition, and Social Proof sections**

Replace `src/app/page.tsx` with a complete Home page implementation containing:

1. **Hero section**: Full viewport, massive headline "TRUST, VERIFIED. PRIVACY, PRESERVED.", subtitle, 2 CTA buttons (primary → /problem, secondary → /solution), 3 stat cards at bottom, floating decorative shapes, pattern overlay with mesh + dots.

2. **Value Proposition section**: 3-column broken grid (vertical offsets on alternate items), cards for Trust Gateway (cyan), Reality Oracle (orange), Cross-Platform Portability (purple). Each with Lucide icon, title, description. CTA button → /solution. Background pattern: stripes + checker.

3. **Social Proof section**: Milestone chips ("15 User Interviews", "Competitive Analysis Complete", "MVP In Development"), NTU + Singapore Web3 mention. Magenta primary accent. Pattern: dots + mesh.

Each section must have:
- PatternOverlay with 2 patterns
- FloatingShapes with 5-8 shapes
- Massive background text (e.g. "TRUST" in hero, "BUILD" in value prop)
- Proper section padding (py-24 to py-32)

**Step 2: Verify page renders**

Run: `npm run dev`, navigate to localhost:3000. All 3 sections should render with Maximalism styling.

**Step 3: Commit**

```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
git add src/app/page.tsx
git commit -m "feat: implement Home page with Hero, Value Proposition, and Social Proof"
```

---

## Task 5: Problem Page

**Files:**
- Create: `src/app/problem/page.tsx`

**Step 1: Build the Problem page with all 4 sections**

Create `src/app/problem/page.tsx` containing:

1. **Hero**: SectionHero with headline "THE TRUST CRISIS IN ONLINE DATING", subtitle "Billions of users. Zero verifiable trust." Pattern: mesh + dots.

2. **Pain Points Grid**: 4 cards in broken grid (2-col on tablet, staggered with translate-y offsets). Cards:
   - Intent Mismatch (magenta, dashed border, 💔 emoji)
   - Fake Profiles & Catfishing (cyan, solid border, ❓ emoji)
   - Credential ≠ Character (yellow, dashed border, 🎭 emoji)
   - No Reputation Portability (orange, solid border, 🔄 emoji)
   Pattern: stripes + checker.

3. **Failed Solutions**: Two-column comparison "What Exists Today" vs "What's Still Missing". Items with strikethrough on "exists" side: ID Verification, Diploma Badges (Ivy Love), Self-Reported Bios, Platform-Specific Ratings. Pattern: dots + stripes.

4. **Market Opportunity**: 4 StatCard components in a row (responsive grid). Values: $19B / 400M / 60% / 45%. Each with different accent color. Pattern: mesh + checker.

**Step 2: Verify page renders**

Navigate to localhost:3000/problem. All sections visible.

**Step 3: Commit**

```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
git add src/app/problem/
git commit -m "feat: implement Problem page with pain points, failed solutions, and market stats"
```

---

## Task 6: Solution Page

**Files:**
- Create: `src/app/solution/page.tsx`

**Step 1: Build the Solution page with all 5 sections**

Create `src/app/solution/page.tsx` containing:

1. **Hero**: Headline "TWO ENGINES. ONE TRUST LAYER." with gradient text. Subtitle. Pattern: mesh + dots.

2. **Trust Gateway Module**: BadgeLabel "SOLVING THE COLD START PROBLEM". Title "Import Your Real-World Reputation". Description paragraph. 3 feature cards (Career Stability Proof, Credit & Lifestyle Proof, Social Authenticity Proof) each with Shield/Lock icon, cyan accent. Pattern: dots + checker.

3. **Reality Oracle Module**: BadgeLabel "SOLVING THE ORACLE PROBLEM". Title "Bridge the Gap Between Online and Offline". Description. 3 feature cards (Double-Blind Attestation, ZK Proof of Co-location, Prediction Market Signals) each with Eye/Radar icon, orange accent. Pattern: stripes + mesh.

4. **How It Works**: Horizontal 4-step flow with icons and connecting lines/arrows. Steps: Join → Import Reputation → Date & Rate → Score Grows. Each step has icon, number, title, one-sentence description. Animated connecting arrows between steps. Pattern: dots + stripes.

5. **B2B Integration**: Title "PLUG TRUST INTO ANY PLATFORM". Description emphasizing API/SaaS. Mentions Tantan, Soul, Momo compatibility. CTA button → /about#contact. Pattern: checker + mesh.

**Step 2: Verify page renders**

Navigate to localhost:3000/solution.

**Step 3: Commit**

```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
git add src/app/solution/
git commit -m "feat: implement Solution page with Trust Gateway, Reality Oracle, and How It Works"
```

---

## Task 7: About Page

**Files:**
- Create: `src/app/about/page.tsx`
- Create: `src/components/contact-form.tsx`

**Step 1: Create ContactForm component**

Create `src/components/contact-form.tsx`:
```tsx
"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const inputBaseClass =
  "w-full rounded-full border-4 border-[#FF3AF2] bg-[#2D1B4E]/50 backdrop-blur-sm px-6 py-4 text-lg font-bold text-white placeholder:text-white/40 transition-all duration-300 focus:border-[#00F5D4] focus:bg-[#2D1B4E] focus:shadow-[0_0_20px_rgba(0,245,212,0.5)] focus:ring-4 focus:ring-[#00F5D4]/30 focus:ring-offset-2 focus:ring-offset-[#FF3AF2] focus:outline-none";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center space-y-4 py-12">
        <p className="font-heading text-4xl font-black uppercase text-shadow-triple gradient-text">
          Message Sent!
        </p>
        <p className="text-xl text-white/80">
          We&apos;ll get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block font-heading text-sm font-bold uppercase tracking-widest text-[#FF3AF2] mb-2 rotate-1">
            Name
          </label>
          <input
            type="text"
            required
            placeholder="Your name"
            className={inputBaseClass}
          />
        </div>
        <div>
          <label className="block font-heading text-sm font-bold uppercase tracking-widest text-[#00F5D4] mb-2 -rotate-1">
            Email
          </label>
          <input
            type="email"
            required
            placeholder="you@company.com"
            className={inputBaseClass}
          />
        </div>
      </div>
      <div>
        <label className="block font-heading text-sm font-bold uppercase tracking-widest text-[#FFE600] mb-2 rotate-1">
          Company
        </label>
        <input
          type="text"
          placeholder="Your company (optional)"
          className={inputBaseClass}
        />
      </div>
      <div>
        <label className="block font-heading text-sm font-bold uppercase tracking-widest text-[#FF6B35] mb-2 -rotate-1">
          Message
        </label>
        <textarea
          required
          rows={4}
          placeholder="Tell us about your platform..."
          className={cn(inputBaseClass, "rounded-2xl")}
        />
      </div>
      <div className="text-center pt-4">
        <Button type="submit" size="lg">
          Book a Demo
        </Button>
      </div>
    </form>
  );
}
```

**Step 2: Build the About page with all 5 sections**

Create `src/app/about/page.tsx` containing:

1. **Hero**: Headline "BUILT BY FOUNDERS WHO LIVED THE PROBLEM". Subtitle. Pattern: mesh + dots.

2. **Founder Profile**: Large card for Keman Mei. Photo placeholder (colored rectangle with initials). Credentials list: NTU MSc, Serial Entrepreneur, Shenzhen Youth Media (AI ed-tech, 100K+ RMB, successful exit), Kongdun Technology (blockchain security, 1.1M+ RMB contracts, Baidu XuperChain). Purple accent. Pattern: dots + checker.

3. **Traction & Milestones**: Vertical timeline with status indicators. Items: 15 user interviews (done), Competitive analysis (done), MVP prototype (in progress), Pilot partnership (target), Seed round (target). Color-coded by status. Pattern: stripes + mesh.

4. **Why Singapore & NTU**: 3 advantage cards: Web3 regulatory clarity, NTU entrepreneurship network, SE Asian market gateway. Cyan/orange/purple accents. Pattern: checker + dots.

5. **Contact Form** (id="contact"): Title "LET'S BUILD TRUST TOGETHER". ContactForm component. Magenta accent. Pattern: mesh + stripes.

**Step 3: Verify page renders**

Navigate to localhost:3000/about. Form should submit and show success message.

**Step 4: Commit**

```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
git add src/app/about/ src/components/contact-form.tsx
git commit -m "feat: implement About page with founder profile, milestones, and contact form"
```

---

## Task 8: Final Polish & Verification

**Files:**
- Possibly modify: any file with issues found during review

**Step 1: Run production build**

```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
npm run build
```
Expected: Build succeeds with no errors.

**Step 2: Visual review checklist**

Navigate through all 4 pages and verify:
- [ ] Dark background (#0D0D1A) throughout
- [ ] 5 accent colors rotating across sections
- [ ] Text shadows on all headlines (triple/mega)
- [ ] Borders are border-4 minimum, accent colors that clash
- [ ] Mixed border styles (solid + dashed) within sections
- [ ] Multi-layered shadows on cards (never single-layer)
- [ ] Pattern overlays on every section (2+ patterns)
- [ ] Floating decorative shapes with animations
- [ ] Massive background typography where specified
- [ ] Typography: Outfit for headings, DM Sans for body
- [ ] Hero headlines text-7xl+ on desktop, text-4xl+ on mobile
- [ ] Buttons: gradient primary, dashed secondary, glow effects
- [ ] Broken grid layouts with vertical offsets
- [ ] Navigation works across all pages, active state visible
- [ ] Mobile responsive: stacked but still maximalist
- [ ] Contact form submits and shows success state

**Step 3: Fix any issues found**

Address each issue individually with targeted edits.

**Step 4: Final commit**

```bash
cd "/mnt/c/Users/wsljn/Desktop/vibe coding"
git add -A
git commit -m "chore: final polish and visual fixes"
```

---

## Dependency Graph

```
Task 1 (Scaffolding)
  └── Task 2 (UI Components)
        └── Task 3 (Header/Footer Layout)
              ├── Task 4 (Home Page)
              ├── Task 5 (Problem Page)
              ├── Task 6 (Solution Page)
              └── Task 7 (About Page)
                    └── Task 8 (Final Polish)
```

Tasks 4-7 can be implemented in parallel once Task 3 is complete, but sequential is recommended to maintain consistency in styling patterns across pages.
