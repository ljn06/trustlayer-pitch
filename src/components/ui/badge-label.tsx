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
