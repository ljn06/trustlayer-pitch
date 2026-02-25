import { ACCENT_COLORS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative border-t-4 border-[#7B2FFF] bg-[#0D0D1A] py-12 px-6 md:px-8">
      <div className="max-w-7xl mx-auto text-center space-y-4">
        <p className="font-heading text-lg font-bold uppercase tracking-widest">
          <span style={{ color: ACCENT_COLORS[0].hex }}>Trust</span>
          <span style={{ color: ACCENT_COLORS[1].hex }}>Layer</span>
          <span className="text-white/60 ml-2">&copy; 2026</span>
        </p>
        <p className="text-white/40 text-sm">
          Built with blockchain. Powered by zero-knowledge proofs.
        </p>
      </div>
    </footer>
  );
}
