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
        <Link
          href="/"
          className="font-heading text-2xl font-black uppercase tracking-tighter text-shadow-single"
        >
          <span className="text-[#FF3AF2]">Trust</span>
          <span className="text-[#00F5D4]">Layer</span>
        </Link>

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

        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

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
