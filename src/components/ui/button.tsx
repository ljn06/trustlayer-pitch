import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-heading font-black uppercase tracking-widest transition-all duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-offset-4 disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#FF3AF2] via-[#7B2FFF] to-[#00F5D4] border-4 border-[#FFE600] rounded-full text-white glow-accent hover:scale-110 hover:shadow-[0_0_30px_rgba(255,58,242,0.7),0_0_60px_rgba(0,245,212,0.5)] active:scale-95 focus:ring-[#FF3AF2] focus:ring-offset-[#00F5D4]",
        secondary:
          "bg-transparent border-4 border-dashed border-[#00F5D4] rounded-full text-white hover:bg-[#00F5D4] hover:border-solid hover:text-[#0D0D1A] hover:scale-105 active:scale-95 focus:ring-[#00F5D4] focus:ring-offset-[#FF3AF2]",
        outline:
          "bg-[#2D1B4E]/50 border-4 border-[#FF3AF2] rounded-full text-white shadow-multi hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0_#FFE600,20px_20px_0_#FF3AF2] active:translate-x-0 active:translate-y-0 active:shadow-none focus:ring-[#FFE600] focus:ring-offset-[#7B2FFF]",
        ghost:
          "bg-transparent rounded-full text-white underline decoration-[#FF3AF2] decoration-4 underline-offset-8 hover:bg-[#2D1B4E]/30 hover:scale-105 active:scale-95 focus:ring-[#7B2FFF] focus:ring-offset-[#FF3AF2]",
      },
      size: {
        default: "h-14 px-10 text-base",
        lg: "h-16 px-12 text-lg",
        sm: "h-10 px-6 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
