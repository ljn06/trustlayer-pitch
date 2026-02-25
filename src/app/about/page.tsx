import { SectionHero } from "@/components/ui/section-hero";
import { PatternOverlay } from "@/components/ui/pattern-overlay";
import { FloatingShapes } from "@/components/ui/floating-shapes";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { BadgeLabel } from "@/components/ui/badge-label";
import { ContactForm } from "@/components/contact-form";

/* ─── Milestone data ─── */
const milestones = [
  {
    status: "done" as const,
    color: "#00F5D4",
    title: "15 User Interviews",
    description:
      "Validated core pain points across dating app power users",
  },
  {
    status: "done" as const,
    color: "#00F5D4",
    title: "Competitive Analysis",
    description:
      "Benchmarked Hicky, Viola.AI, and blockchain dating pioneers",
  },
  {
    status: "in-progress" as const,
    color: "#FFE600",
    title: "MVP Prototype",
    description:
      "Smart contract & ZKP algorithm — 3-month target",
  },
  {
    status: "target" as const,
    color: "#FF6B35",
    title: "Platform Pilot",
    description:
      "Partnership with 1-2 mid-tier platforms like Soul",
  },
  {
    status: "target" as const,
    color: "#FF3AF2",
    title: "Seed Round",
    description:
      "Funding for 6-month runway and team expansion",
  },
];

const statusLabel: Record<string, string> = {
  done: "DONE",
  "in-progress": "IN PROGRESS",
  target: "TARGET",
};

/* ─── Credential data ─── */
const credentials = [
  {
    title: "Education",
    description:
      "NTU Master of Science in Entrepreneurship & Innovation",
    color: "#FF3AF2",
  },
  {
    title: "Ed-Tech Exit",
    description:
      "Shenzhen Youth Media — AI-powered tutoring, 100K+ RMB revenue, successful transfer",
    color: "#00F5D4",
  },
  {
    title: "Blockchain Security",
    description:
      "Kongdun Technology — 1.1M+ RMB in contracts, Baidu XuperChain collaboration",
    color: "#FFE600",
  },
  {
    title: "Serial Entrepreneur",
    description:
      "2 companies founded, full lifecycle from inception to exit",
    color: "#FF6B35",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* ━━━ Section 1 — Hero ━━━ */}
      <section className="relative overflow-hidden">
        <PatternOverlay patterns={["mesh", "dots"]} />
        <FloatingShapes
          shapes={[
            { icon: "sparkles", top: "10%", left: "5%", size: 36, colorIndex: 0, animation: "animate-float", delay: "0s" },
            { icon: "star", top: "20%", left: "85%", size: 28, colorIndex: 1, animation: "animate-float-reverse", delay: "0.5s" },
            { icon: "heart", top: "60%", left: "90%", size: 32, colorIndex: 2, animation: "animate-wiggle", delay: "1s" },
            { icon: "shield", top: "70%", left: "8%", size: 30, colorIndex: 3, animation: "animate-bounce-subtle", delay: "1.5s" },
            { icon: "zap", top: "40%", left: "50%", size: 26, colorIndex: 4, animation: "animate-spin-slow", delay: "2s" },
          ]}
        />

        {/* Background watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0" aria-hidden="true">
          <span className="font-heading font-black uppercase text-[14rem] md:text-[20rem] text-white opacity-[0.03] select-none leading-none">
            TEAM
          </span>
        </div>

        <SectionHero
          headline="BUILT BY FOUNDERS WHO LIVED THE PROBLEM"
          subheadline="From dating app power users to trust infrastructure builders."
        />
      </section>

      {/* ━━━ Section 2 — Founder Profile ━━━ */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["dots", "checker"]} />

        <div className="relative z-10 max-w-7xl mx-auto">
          <Card accentColor="#7B2FFF" borderStyle="solid">
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Photo placeholder */}
                <div className="md:col-span-1 flex items-start justify-center">
                  <div className="w-full aspect-square rounded-2xl border-4 border-dashed border-[#FF3AF2] bg-[#2D1B4E] flex items-center justify-center">
                    <span className="text-6xl font-heading font-black gradient-text select-none">
                      KM
                    </span>
                  </div>
                </div>

                {/* Bio */}
                <div className="md:col-span-2">
                  <h2 className="text-3xl md:text-4xl font-heading font-black uppercase tracking-tighter text-shadow-double">
                    KEMAN MEI
                  </h2>
                  <div className="mt-3">
                    <BadgeLabel text="Founder & CEO" accentColor="#7B2FFF" />
                  </div>

                  <div className="space-y-3 mt-6">
                    {credentials.map((cred) => (
                      <div
                        key={cred.title}
                        className="border-l-4 pl-4"
                        style={{ borderColor: cred.color }}
                      >
                        <p
                          className="font-heading font-bold uppercase text-sm tracking-widest"
                          style={{ color: cred.color }}
                        >
                          {cred.title}
                        </p>
                        <p className="text-white/80 text-base">
                          {cred.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ━━━ Section 3 — Traction & Milestones ━━━ */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["stripes", "mesh"]} />

        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="font-heading font-black uppercase tracking-tighter text-3xl md:text-5xl text-shadow-double text-center mb-16">
            TRACTION &amp; MILESTONES
          </h2>

          {/* Vertical timeline */}
          <div className="relative max-w-3xl mx-auto">
            {milestones.map((m, i) => (
              <div key={m.title} className="relative flex gap-6 pb-12 last:pb-0">
                {/* Vertical line + dot */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-4 h-4 rounded-full shrink-0 z-10"
                    style={{ backgroundColor: m.color, boxShadow: `0 0 12px ${m.color}80` }}
                  />
                  {i < milestones.length - 1 && (
                    <div
                      className="w-0 flex-1 border-l-4"
                      style={{ borderColor: `${m.color}40` }}
                    />
                  )}
                </div>

                {/* Content */}
                <div className="-mt-1">
                  <span
                    className="inline-block font-heading text-xs font-bold uppercase tracking-widest mb-1 px-3 py-1 rounded-full"
                    style={{
                      color: m.color,
                      backgroundColor: `${m.color}20`,
                    }}
                  >
                    {statusLabel[m.status]}
                  </span>
                  <h3 className="font-heading font-black uppercase tracking-tighter text-xl md:text-2xl text-white text-shadow-single">
                    {m.title}
                  </h3>
                  <p className="text-white/80 text-base mt-1">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ Section 4 — Why Singapore & NTU ━━━ */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["checker", "dots"]} />

        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="font-heading font-black uppercase tracking-tighter text-3xl md:text-5xl text-shadow-double text-center mb-16">
            WHY SINGAPORE &amp; NTU
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card accentColor="#00F5D4" borderStyle="solid">
              <CardHeader>
                <CardTitle>Web3 Regulatory Clarity</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Singapore&apos;s progressive blockchain regulation provides a
                  stable foundation for building trust infrastructure.
                </CardDescription>
              </CardContent>
            </Card>

            <Card
              accentColor="#FF6B35"
              borderStyle="dashed"
              className="md:translate-y-6"
            >
              <CardHeader>
                <CardTitle>NTU Network</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Access to entrepreneurship mentors, industry partnerships, and
                  a global alumni network.
                </CardDescription>
              </CardContent>
            </Card>

            <Card accentColor="#7B2FFF" borderStyle="solid">
              <CardHeader>
                <CardTitle>SE Asian Gateway</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Strategic position to expand into Southeast Asia&apos;s rapidly
                  growing dating market.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ━━━ Section 5 — Contact Form ━━━ */}
      <section id="contact" className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["mesh", "stripes"]} />
        <FloatingShapes
          shapes={[
            { icon: "heart", top: "15%", left: "5%", size: 30, colorIndex: 0, animation: "animate-float", delay: "0s" },
            { icon: "sparkles", top: "25%", left: "90%", size: 28, colorIndex: 1, animation: "animate-float-reverse", delay: "0.7s" },
            { icon: "star", top: "75%", left: "10%", size: 24, colorIndex: 2, animation: "animate-wiggle", delay: "1.2s" },
            { icon: "lock", top: "70%", left: "88%", size: 26, colorIndex: 4, animation: "animate-bounce-subtle", delay: "1.8s" },
          ]}
        />

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h2 className="font-heading font-black uppercase tracking-tighter text-3xl md:text-5xl text-shadow-triple gradient-text mb-16">
            LET&apos;S BUILD TRUST TOGETHER
          </h2>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
