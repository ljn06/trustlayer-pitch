"use client";

import {
  Sparkles,
  Star,
  Heart,
  Lock,
  Link,
  Shield,
  Zap,
  Circle,
} from "lucide-react";
import { ACCENT_COLORS } from "@/lib/constants";

interface Shape {
  icon: "sparkles" | "star" | "heart" | "lock" | "link" | "shield" | "zap" | "circle";
  top: string;
  left: string;
  size: number;
  colorIndex: number;
  animation: "animate-float" | "animate-float-reverse" | "animate-wiggle" | "animate-bounce-subtle" | "animate-spin-slow";
  delay?: string;
}

const iconMap = {
  sparkles: Sparkles,
  star: Star,
  heart: Heart,
  lock: Lock,
  link: Link,
  shield: Shield,
  zap: Zap,
  circle: Circle,
};

interface FloatingShapesProps {
  shapes: Shape[];
}

export function FloatingShapes({ shapes }: FloatingShapesProps) {
  return (
    <>
      {shapes.map((shape, i) => {
        const Icon = iconMap[shape.icon];
        const color = ACCENT_COLORS[shape.colorIndex % ACCENT_COLORS.length];
        return (
          <div
            key={i}
            className={`absolute ${shape.animation} pointer-events-none z-30 will-change-transform`}
            style={{
              top: shape.top,
              left: shape.left,
              animationDelay: shape.delay || "0s",
            }}
            aria-hidden="true"
          >
            <Icon
              size={shape.size}
              color={color.hex}
              strokeWidth={2.5}
              className="opacity-60"
            />
          </div>
        );
      })}
    </>
  );
}
