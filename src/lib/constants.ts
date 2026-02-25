export const ACCENT_COLORS = [
  { name: "magenta", hex: "#FF3AF2", rgb: "255, 58, 242" },
  { name: "cyan", hex: "#00F5D4", rgb: "0, 245, 212" },
  { name: "yellow", hex: "#FFE600", rgb: "255, 230, 0" },
  { name: "orange", hex: "#FF6B35", rgb: "255, 107, 53" },
  { name: "purple", hex: "#7B2FFF", rgb: "123, 47, 255" },
] as const;

export const COLORS = {
  background: "#0D0D1A",
  foreground: "#FFFFFF",
  muted: "#2D1B4E",
  accent: "#FF3AF2",
  secondary: "#00F5D4",
  tertiary: "#FFE600",
  quaternary: "#FF6B35",
  quinary: "#7B2FFF",
} as const;

export function getAccentColor(index: number) {
  return ACCENT_COLORS[index % ACCENT_COLORS.length];
}

export function getClashingBorder(accentIndex: number) {
  return ACCENT_COLORS[(accentIndex + 2) % ACCENT_COLORS.length];
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Problem", href: "/problem" },
  { label: "Solution", href: "/solution" },
  { label: "About", href: "/about" },
] as const;
