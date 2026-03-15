import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="px-8 py-14 sm:px-12 sm:py-16 text-center relative overflow-hidden"
          style={{ backgroundColor: "var(--brand-navy)" }}
        >
          {/* Accent line top */}
          <div
            className="absolute top-0 left-0 right-0 h-1"
            style={{ backgroundColor: "var(--brand-blue)" }}
          />

          {/* Background grid texture */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative">
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase mb-4"
              style={{ color: "#93c5fd" }}
            >
              Ready to Get Started?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight max-w-xl mx-auto tracking-tight">
              Let&apos;s Make Your Home Work Better
            </h2>
            <p className="text-white/55 text-base mb-9 max-w-md mx-auto leading-relaxed">
              Get in touch today for a free, no-obligation estimate. We&apos;ll handle the details — you just enjoy the results.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: "var(--brand-blue)" }}
              >
                Get Free Estimate
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white border border-white/20 transition-all duration-200 hover:bg-white/10"
              >
                <Phone className="w-4 h-4" />
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
