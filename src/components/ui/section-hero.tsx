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
