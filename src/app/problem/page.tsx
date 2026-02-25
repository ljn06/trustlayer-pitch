import { SectionHero } from "@/components/ui/section-hero";
import { PatternOverlay } from "@/components/ui/pattern-overlay";
import { FloatingShapes } from "@/components/ui/floating-shapes";
import { StatCard } from "@/components/ui/stat-card";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { ACCENT_COLORS, getAccentColor } from "@/lib/constants";

export const metadata = {
  title: "The Problem — TrustLayer",
  description:
    "The trust crisis in online dating: fake profiles, intent mismatch, and zero reputation portability.",
};

export default function ProblemPage() {
  return (
    <>
      {/* ─── Section 1: Hero ─── */}
      <div className="relative overflow-hidden">
        <PatternOverlay patterns={["mesh", "dots"]} />

        <FloatingShapes
          shapes={[
            {
              icon: "heart",
              top: "10%",
              left: "5%",
              size: 48,
              colorIndex: 0,
              animation: "animate-float",
              delay: "0s",
            },
            {
              icon: "zap",
              top: "20%",
              left: "85%",
              size: 40,
              colorIndex: 1,
              animation: "animate-float-reverse",
              delay: "1s",
            },
            {
              icon: "circle",
              top: "60%",
              left: "10%",
              size: 36,
              colorIndex: 2,
              animation: "animate-wiggle",
              delay: "0.5s",
            },
            {
              icon: "sparkles",
              top: "70%",
              left: "90%",
              size: 44,
              colorIndex: 3,
              animation: "animate-bounce-subtle",
              delay: "1.5s",
            },
            {
              icon: "heart",
              top: "40%",
              left: "50%",
              size: 32,
              colorIndex: 4,
              animation: "animate-spin-slow",
              delay: "2s",
            },
            {
              icon: "zap",
              top: "80%",
              left: "40%",
              size: 28,
              colorIndex: 0,
              animation: "animate-float",
              delay: "0.8s",
            },
          ]}
        />

        {/* Background text */}
        <span
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12rem] md:text-[18rem] opacity-[0.03] font-heading font-black uppercase select-none pointer-events-none z-0"
          aria-hidden="true"
        >
          CRISIS
        </span>

        <SectionHero
          headline="THE TRUST CRISIS IN ONLINE DATING"
          subheadline="Billions of users. Zero verifiable trust."
        />
      </div>

      {/* ─── Section 2: Pain Points Grid ─── */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["stripes", "checker"]} />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 — Intent Mismatch */}
            <Card accentColor="#FF3AF2" borderStyle="dashed">
              <CardHeader>
                <span className="text-5xl" aria-hidden="true">
                  💔
                </span>
              </CardHeader>
              <CardContent>
                <CardTitle>Intent Mismatch</CardTitle>
                <CardDescription>
                  Platforms don&apos;t separate users seeking long-term
                  relationships from those seeking hookups. Serious users waste
                  time on mismatched intentions.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Card 2 — Fake Profiles */}
            <Card
              accentColor="#00F5D4"
              borderStyle="solid"
              className="md:translate-y-8"
            >
              <CardHeader>
                <span className="text-5xl" aria-hidden="true">
                  ❓
                </span>
              </CardHeader>
              <CardContent>
                <CardTitle>Fake Profiles &amp; Catfishing</CardTitle>
                <CardDescription>
                  60% of users worry about fake profiles. Traditional
                  verification proves identity, not character.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Card 3 — Credential ≠ Character */}
            <Card accentColor="#FFE600" borderStyle="dashed">
              <CardHeader>
                <span className="text-5xl" aria-hidden="true">
                  🎭
                </span>
              </CardHeader>
              <CardContent>
                <CardTitle>Credential ≠ Character</CardTitle>
                <CardDescription>
                  Apps like Ivy Love verify diplomas, but a degree doesn&apos;t
                  prove you&apos;re a good partner. Title-based trust is shallow
                  trust.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Card 4 — No Portability */}
            <Card
              accentColor="#FF6B35"
              borderStyle="solid"
              className="md:translate-y-8"
            >
              <CardHeader>
                <span className="text-5xl" aria-hidden="true">
                  🔄
                </span>
              </CardHeader>
              <CardContent>
                <CardTitle>No Reputation Portability</CardTitle>
                <CardDescription>
                  Your positive dating history on one app is invisible on
                  another. Every new platform resets you to zero.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ─── Section 3: Failed Solutions Comparison ─── */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["dots", "stripes"]} />

        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="font-heading font-black uppercase tracking-tighter text-3xl md:text-4xl text-shadow-double text-center mb-16">
            WHAT EXISTS TODAY
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left column — Current Solutions */}
            <div className="space-y-6">
              <h3 className="font-heading font-black uppercase tracking-tighter text-xl text-white/60 mb-4">
                Current Solutions
              </h3>

              {[
                {
                  title: "ID Verification",
                  description: "Proves identity, not intent",
                },
                {
                  title: "Diploma Badges (Ivy Love)",
                  description: "Credential ≠ character",
                },
                {
                  title: "Self-Reported Bios",
                  description: "Unverifiable claims",
                },
                {
                  title: "Platform-Specific Ratings",
                  description: "Non-portable, gameable",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="border-2 border-dashed border-white/20 rounded-2xl p-4"
                >
                  <p className="line-through text-white/40 font-bold mb-1">
                    {item.title}
                  </p>
                  <p className="text-white/60">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Right column — What's Still Missing */}
            <div className="space-y-6">
              <h3 className="font-heading font-black uppercase tracking-tighter text-xl text-white/60 mb-4">
                What&apos;s Still Missing
              </h3>

              {[
                {
                  title: "Intent Verification",
                  description: "Prove dating goals, not just identity",
                  colorIndex: 0,
                },
                {
                  title: "Character-Based Trust",
                  description: "Reputation from actual dating behavior",
                  colorIndex: 1,
                },
                {
                  title: "Privacy-Preserving Proof",
                  description: "Share trust without exposing history",
                  colorIndex: 2,
                },
                {
                  title: "Cross-Platform Portability",
                  description: "One score that follows you everywhere",
                  colorIndex: 3,
                },
              ].map((item) => {
                const accent = getAccentColor(item.colorIndex);
                return (
                  <div
                    key={item.title}
                    className="border-4 rounded-2xl p-4"
                    style={{ borderColor: accent.hex }}
                  >
                    <p className="font-bold mb-1" style={{ color: accent.hex }}>
                      {item.title}
                    </p>
                    <p className="text-white/80">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section 4: Market Opportunity ─── */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["mesh", "checker"]} />

        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="font-heading font-black uppercase tracking-tighter text-3xl md:text-4xl text-shadow-double text-center mb-16">
            THE OPPORTUNITY
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              value="$19B"
              label="Global Dating Market"
              accentColor="#FF3AF2"
            />
            <StatCard
              value="400M"
              label="Singles in China"
              accentColor="#00F5D4"
            />
            <StatCard
              value="60%"
              label="Fear Fake Profiles"
              accentColor="#FFE600"
            />
            <StatCard
              value="45%"
              label="Fraud Reduction Demand"
              accentColor="#FF6B35"
            />
          </div>
        </div>
      </section>
    </>
  );
}
