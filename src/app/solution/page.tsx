import Link from "next/link";
import {
  Shield,
  Lock,
  Star,
  Eye,
  MapPin,
  AlertTriangle,
} from "lucide-react";
import { SectionHero } from "@/components/ui/section-hero";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FloatingShapes } from "@/components/ui/floating-shapes";
import { PatternOverlay } from "@/components/ui/pattern-overlay";
import { BadgeLabel } from "@/components/ui/badge-label";

export default function SolutionPage() {
  return (
    <>
      {/* ===== Section 1: Hero ===== */}
      <div className="relative overflow-hidden">
        <PatternOverlay patterns={["mesh", "dots"]} />
        <FloatingShapes
          shapes={[
            {
              icon: "shield",
              top: "10%",
              left: "5%",
              size: 48,
              colorIndex: 1,
              animation: "animate-float",
              delay: "0s",
            },
            {
              icon: "lock",
              top: "20%",
              left: "85%",
              size: 40,
              colorIndex: 0,
              animation: "animate-float-reverse",
              delay: "0.5s",
            },
            {
              icon: "zap",
              top: "60%",
              left: "10%",
              size: 36,
              colorIndex: 2,
              animation: "animate-wiggle",
              delay: "1s",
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
              icon: "shield",
              top: "40%",
              left: "92%",
              size: 32,
              colorIndex: 4,
              animation: "animate-spin-slow",
              delay: "2s",
            },
            {
              icon: "sparkles",
              top: "80%",
              left: "50%",
              size: 28,
              colorIndex: 1,
              animation: "animate-float",
              delay: "0.8s",
            },
          ]}
        />
        {/* Background text */}
        <span
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14rem] md:text-[20rem] font-heading font-black uppercase opacity-[0.03] text-white select-none pointer-events-none z-0"
          aria-hidden="true"
        >
          SOLVE
        </span>
        <SectionHero
          headline="TWO ENGINES. ONE TRUST LAYER."
          subheadline="We don't just verify who you are — we prove how you date."
          useGradientText={true}
        />
      </div>

      {/* ===== Section 2: Trust Gateway Module ===== */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["dots", "checker"]} />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <BadgeLabel
              text="SOLVING THE COLD START PROBLEM"
              accentColor="#00F5D4"
              className="mb-6"
            />
            <h2 className="font-heading font-black uppercase tracking-tighter text-3xl md:text-5xl text-shadow-triple mt-6">
              IMPORT YOUR REAL-WORLD REPUTATION
            </h2>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mt-6 leading-relaxed">
              Via zkTLS technology, users import Web2 reputation — LinkedIn
              tenure, credit scores, social account age — as zero-knowledge
              proofs. No raw data exposed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <Card accentColor="#00F5D4" borderStyle="solid">
              <CardHeader>
                <Shield size={40} color="#00F5D4" strokeWidth={2.5} />
              </CardHeader>
              <CardContent>
                <CardTitle>Career Stability Proof</CardTitle>
                <CardDescription>
                  Prove 3+ years employed without revealing your company
                </CardDescription>
              </CardContent>
            </Card>

            {/* Card 2 */}
            <Card
              accentColor="#00F5D4"
              borderStyle="dashed"
              className="md:translate-y-6"
            >
              <CardHeader>
                <Lock size={40} color="#00F5D4" strokeWidth={2.5} />
              </CardHeader>
              <CardContent>
                <CardTitle>Credit &amp; Lifestyle Proof</CardTitle>
                <CardDescription>
                  Verify financial stability without exposing balances
                </CardDescription>
              </CardContent>
            </Card>

            {/* Card 3 */}
            <Card accentColor="#00F5D4" borderStyle="solid">
              <CardHeader>
                <Star size={40} color="#00F5D4" strokeWidth={2.5} />
              </CardHeader>
              <CardContent>
                <CardTitle>Social Authenticity Proof</CardTitle>
                <CardDescription>
                  Show 5-year-old accounts to filter out bots
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ===== Section 3: Reality Oracle Module ===== */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["stripes", "mesh"]} />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <BadgeLabel
              text="SOLVING THE ORACLE PROBLEM"
              accentColor="#FF6B35"
              className="mb-6"
            />
            <h2 className="font-heading font-black uppercase tracking-tighter text-3xl md:text-5xl text-shadow-triple mt-6">
              BRIDGE THE GAP BETWEEN ONLINE AND OFFLINE
            </h2>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mt-6 leading-relaxed">
              Double-blind Commit-Reveal feedback combined with ZK co-location
              proof ensures on-chain trust scores reflect real-world behavior.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <Card accentColor="#FF6B35" borderStyle="solid">
              <CardHeader>
                <Eye size={40} color="#FF6B35" strokeWidth={2.5} />
              </CardHeader>
              <CardContent>
                <CardTitle>Double-Blind Attestation</CardTitle>
                <CardDescription>
                  Both parties submit sealed feedback. No retaliation, only
                  truth.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Card 2 */}
            <Card
              accentColor="#FF6B35"
              borderStyle="dashed"
              className="md:translate-y-6"
            >
              <CardHeader>
                <MapPin size={40} color="#FF6B35" strokeWidth={2.5} />
              </CardHeader>
              <CardContent>
                <CardTitle>ZK Proof of Co-location</CardTitle>
                <CardDescription>
                  Bluetooth handshake proves you actually met in person.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Card 3 */}
            <Card accentColor="#FF6B35" borderStyle="solid">
              <CardHeader>
                <AlertTriangle size={40} color="#FF6B35" strokeWidth={2.5} />
              </CardHeader>
              <CardContent>
                <CardTitle>Prediction Market Signals</CardTitle>
                <CardDescription>
                  Repeated flags from different users trigger circuit breakers.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ===== Section 4: How It Works ===== */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["dots", "stripes"]} />
        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="font-heading font-black uppercase tracking-tighter text-3xl md:text-5xl text-shadow-double text-center mb-16">
            HOW IT WORKS
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {/* Step 1 */}
            <div className="flex items-center gap-4 lg:gap-0">
              <div
                className="border-4 rounded-3xl p-6 text-center bg-[#2D1B4E]/80 backdrop-blur-sm flex-1"
                style={{
                  borderColor: "#FF3AF2",
                  boxShadow:
                    "8px 8px 0 #FF3AF240, 16px 16px 0 #FF3AF220",
                }}
              >
                <div
                  className="text-6xl font-black font-heading leading-none mb-3"
                  style={{ color: "#FF3AF2" }}
                >
                  01
                </div>
                <h3 className="font-heading font-bold uppercase text-lg mb-2">
                  Join &amp; Import
                </h3>
                <p className="text-white/70 text-sm">
                  Connect Web2 accounts and generate ZK reputation proofs
                </p>
              </div>
              <span className="hidden lg:block text-3xl text-white/30 flex-shrink-0 ml-4">
                &rarr;
              </span>
            </div>

            {/* Step 2 */}
            <div className="flex items-center gap-4 lg:gap-0">
              <div
                className="border-4 rounded-3xl p-6 text-center bg-[#2D1B4E]/80 backdrop-blur-sm flex-1"
                style={{
                  borderColor: "#00F5D4",
                  boxShadow:
                    "8px 8px 0 #00F5D440, 16px 16px 0 #00F5D420",
                }}
              >
                <div
                  className="text-6xl font-black font-heading leading-none mb-3"
                  style={{ color: "#00F5D4" }}
                >
                  02
                </div>
                <h3 className="font-heading font-bold uppercase text-lg mb-2">
                  Get Your Score
                </h3>
                <p className="text-white/70 text-sm">
                  Receive a non-zero initial trust score from day one
                </p>
              </div>
              <span className="hidden lg:block text-3xl text-white/30 flex-shrink-0 ml-4">
                &rarr;
              </span>
            </div>

            {/* Step 3 */}
            <div className="flex items-center gap-4 lg:gap-0">
              <div
                className="border-4 rounded-3xl p-6 text-center bg-[#2D1B4E]/80 backdrop-blur-sm flex-1"
                style={{
                  borderColor: "#FFE600",
                  boxShadow:
                    "8px 8px 0 #FFE60040, 16px 16px 0 #FFE60020",
                }}
              >
                <div
                  className="text-6xl font-black font-heading leading-none mb-3"
                  style={{ color: "#FFE600" }}
                >
                  03
                </div>
                <h3 className="font-heading font-bold uppercase text-lg mb-2">
                  Date &amp; Rate
                </h3>
                <p className="text-white/70 text-sm">
                  Both parties submit double-blind feedback after meeting
                </p>
              </div>
              <span className="hidden lg:block text-3xl text-white/30 flex-shrink-0 ml-4">
                &rarr;
              </span>
            </div>

            {/* Step 4 */}
            <div className="flex items-center">
              <div
                className="border-4 rounded-3xl p-6 text-center bg-[#2D1B4E]/80 backdrop-blur-sm flex-1"
                style={{
                  borderColor: "#FF6B35",
                  boxShadow:
                    "8px 8px 0 #FF6B3540, 16px 16px 0 #FF6B3520",
                }}
              >
                <div
                  className="text-6xl font-black font-heading leading-none mb-3"
                  style={{ color: "#FF6B35" }}
                >
                  04
                </div>
                <h3 className="font-heading font-bold uppercase text-lg mb-2">
                  Grow &amp; Port
                </h3>
                <p className="text-white/70 text-sm">
                  Your trust score grows and travels across platforms
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Section 5: B2B Integration ===== */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-8">
        <PatternOverlay patterns={["checker", "mesh"]} />
        {/* Background text */}
        <span
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14rem] font-heading font-black uppercase opacity-[0.03] text-white select-none pointer-events-none z-0"
          aria-hidden="true"
        >
          API
        </span>
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h2 className="font-heading font-black uppercase tracking-tighter text-3xl md:text-5xl text-shadow-triple mb-8">
            PLUG TRUST INTO ANY PLATFORM
          </h2>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-12 leading-relaxed">
            One API call integrates our trust verification into any dating or
            social platform. Compatible with Tantan, Soul, Momo, and more.
          </p>
          <Link href="/about#contact">
            <Button variant="default">Get in Touch</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
