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
