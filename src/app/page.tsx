import Link from "next/link";
import { Shield, Eye, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { FloatingShapes } from "@/components/ui/floating-shapes";
import { PatternOverlay } from "@/components/ui/pattern-overlay";

export default function Home() {
  return (
    <>
      {/* ─── Section 1: Hero ─── */}
      <section className="relative min-h-screen overflow-hidden flex items-center">
        <PatternOverlay patterns={["mesh", "dots"]} />

        <FloatingShapes
          shapes={[
            {
              icon: "sparkles",
              top: "10%",
              left: "5%",
              size: 48,
              colorIndex: 0,
              animation: "animate-float",
              delay: "0s",
            },
            {
              icon: "star",
              top: "15%",
              left: "85%",
              size: 40,
              colorIndex: 1,
              animation: "animate-float-reverse",
              delay: "0.5s",
            },
            {
              icon: "heart",
              top: "60%",
              left: "90%",
              size: 36,
              colorIndex: 2,
              animation: "animate-wiggle",
              delay: "1s",
            },
            {
              icon: "lock",
              top: "70%",
              left: "8%",
              size: 44,
              colorIndex: 3,
              animation: "animate-bounce-subtle",
              delay: "0.3s",
            },
            {
              icon: "link",
              top: "30%",
              left: "92%",
              size: 32,
              colorIndex: 4,
              animation: "animate-spin-slow",
              delay: "0.7s",
            },
            {
              icon: "shield",
              top: "80%",
              left: "50%",
              size: 52,
              colorIndex: 0,
              animation: "animate-float",
              delay: "1.2s",
            },
            {
              icon: "sparkles",
              top: "45%",
              left: "3%",
              size: 28,
              colorIndex: 2,
              animation: "animate-float-reverse",
              delay: "0.9s",
            },
            {
              icon: "star",
              top: "85%",
              left: "75%",
              size: 34,
              colorIndex: 4,
              animation: "animate-wiggle",
              delay: "1.5s",
            },
          ]}
        />

        {/* Massive background text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="text-[14rem] md:text-[20rem] opacity-[0.03] font-heading font-black uppercase leading-none">
            TRUST
          </span>
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto text-center py-24 md:py-32 px-6 md:px-8 w-full">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black uppercase tracking-tighter leading-none mb-6 text-shadow-mega">
            TRUST, VERIFIED.
            <br />
            PRIVACY, PRESERVED.
          </h1>

          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-12">
            The blockchain-powered trust infrastructure for dating platforms
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <Link href="/problem">
              <Button>Explore the Problem</Button>
            </Link>
            <Link href="/solution">
              <Button variant="secondary">See Our Solution</Button>
            </Link>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
          </div>
        </div>
      </section>

      {/* ─── Section 2: Value Proposition ─── */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["stripes", "checker"]} />

        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-shadow-triple font-heading font-black uppercase text-center mb-16">
            WHY TRUSTLAYER?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <Card accentColor="#00F5D4" borderStyle="dashed">
              <Shield size={40} color="#00F5D4" className="mb-4" />
              <CardHeader>
                <CardTitle>Trust Gateway</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Import real-world reputation via zero-knowledge proofs
                </CardDescription>
              </CardContent>
            </Card>

            {/* Card 2 — offset on md */}
            <Card
              accentColor="#FF6B35"
              borderStyle="solid"
              className="md:translate-y-8"
            >
              <Eye size={40} color="#FF6B35" className="mb-4" />
              <CardHeader>
                <CardTitle>Reality Oracle</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Verify offline behavior through game-theory mechanics
                </CardDescription>
              </CardContent>
            </Card>

            {/* Card 3 */}
            <Card accentColor="#7B2FFF" borderStyle="dashed">
              <LinkIcon size={40} color="#7B2FFF" className="mb-4" />
              <CardHeader>
                <CardTitle>Cross-Platform Portability</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  One trust score, every dating app
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 text-center">
            <Link href="/solution">
              <Button variant="secondary">Dive Into Our Solution</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Section 3: Social Proof / Traction ─── */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["dots", "mesh"]} />

        {/* Background text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="text-[14rem] md:text-[20rem] opacity-[0.03] font-heading font-black uppercase leading-none">
            BUILD
          </span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl text-shadow-double font-heading font-black uppercase mb-16">
            TRACTION
          </h2>

          {/* Milestone chips */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-12">
            <span
              className="rounded-full border-4 border-dashed px-6 py-3 font-heading font-bold uppercase tracking-widest text-sm"
              style={{ borderColor: "#FF3AF2", color: "#FF3AF2" }}
            >
              15 User Interviews
            </span>
            <span
              className="rounded-full border-4 border-dashed px-6 py-3 font-heading font-bold uppercase tracking-widest text-sm"
              style={{ borderColor: "#00F5D4", color: "#00F5D4" }}
            >
              Competitive Analysis Complete
            </span>
            <span
              className="rounded-full border-4 border-dashed px-6 py-3 font-heading font-bold uppercase tracking-widest text-sm"
              style={{ borderColor: "#FFE600", color: "#FFE600" }}
            >
              MVP In Development
            </span>
          </div>

          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Born at NTU and plugged into the vibrant Singapore Web3 ecosystem
            &mdash; backed by mentors, builders, and a city that ships.
          </p>
        </div>
      </section>
    </>
  );
}
