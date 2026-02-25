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
