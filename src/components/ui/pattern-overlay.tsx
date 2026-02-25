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
