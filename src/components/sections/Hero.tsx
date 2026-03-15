import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";

export function Hero() {
  return (
    <>
      {/* ── Desktop hero ─────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden hidden lg:block"
        style={{ minHeight: "70vh", backgroundColor: "#f8fafc", paddingTop: "80px" }}
      >
        {/* Image: absolutely covers the right ~52% of the hero */}
        <div className="absolute inset-y-0 right-0 w-[52%]">
          <Image
            src="/images/hero_image.webp"
            alt="Professional home renovation by ElchinWorks"
            fill
            priority
            className="object-cover object-[60%_center]"
            sizes="52vw"
          />
        </div>

        {/* Gradient overlay: solid bg-color on left → transparent on right */}
        {/* This lets text stay readable while the image bleeds in naturally */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, #f8fafc 42%, #f8fafc 50%, rgba(248,250,252,0.6) 62%, transparent 75%)",
          }}
        />

        {/* Bottom blue accent bar, above everything */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[3px] z-20"
          style={{ backgroundColor: "var(--brand-blue)" }}
        />

        {/* Content: sits above gradient + image via z-10 */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
          <div
            className="flex items-center"
            style={{ minHeight: "calc(70vh - 80px)" }}
          >
            <div className="max-w-xl py-10">
              <span
                className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase px-3 py-1.5 border mb-7"
                style={{
                  color: "var(--brand-blue)",
                  borderColor: "rgba(30,58,138,0.25)",
                  backgroundColor: "rgba(30,58,138,0.06)",
                }}
              >
                <span
                  className="w-1.5 h-1.5"
                  style={{ backgroundColor: "var(--brand-blue)" }}
                />
                Serving the Greater Toronto Area
              </span>

              <h1 className="text-5xl xl:text-6xl font-black leading-[1.05] tracking-tight mb-6 text-[#0f172a]">
                Reliable Home Repairs &{" "}
                <span style={{ color: "var(--brand-blue)" }}>Renovations</span>{" "}
                Done Right
              </h1>

              <p className="text-lg text-[#475569] leading-relaxed mb-9 max-w-md">
                ElchinWorks helps GTA homeowners with professional repairs, smart upgrades, and renovation work — on time, on budget, to a high standard.
              </p>

              <div className="flex gap-3 mb-10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "var(--brand-blue)" }}
                >
                  Get Free Estimate
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#0f172a] border border-[#cbd5e1] bg-white/90 transition-colors hover:border-[#1e3a8a]/50"
                >
                  View Services
                </Link>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {["Reliable Workmanship", "Clear Communication", "Quality Results"].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color: "var(--brand-blue)" }}
                      strokeWidth={2}
                    />
                    <span className="text-sm text-[#475569] font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Rating badge */}
        <div className="absolute top-24 right-8 z-20 bg-white px-3.5 py-2.5 shadow-[0_4px_20px_rgba(15,23,42,0.14)] border border-[#e2e8f0]">
          <div className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 fill-[#1e3a8a] text-[#1e3a8a]" />
            <span className="text-sm font-black text-[#0f172a]">5.0</span>
            <span className="text-xs text-[#64748b]">Rating</span>
          </div>
        </div>
      </section>

      {/* ── Mobile: stacked ──────────────────────────────────────────────── */}
      <section className="lg:hidden bg-[#f8fafc]" style={{ paddingTop: "80px" }}>
        <div className="px-4 sm:px-6 py-12">
          <span
            className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase px-3 py-1.5 border mb-6"
            style={{
              color: "var(--brand-blue)",
              borderColor: "rgba(30,58,138,0.25)",
              backgroundColor: "rgba(30,58,138,0.06)",
            }}
          >
            <span
              className="w-1.5 h-1.5"
              style={{ backgroundColor: "var(--brand-blue)" }}
            />
            Serving the Greater Toronto Area
          </span>

          <h1 className="text-4xl sm:text-5xl font-black leading-[1.05] tracking-tight mb-5 text-[#0f172a]">
            Reliable Home Repairs &{" "}
            <span style={{ color: "var(--brand-blue)" }}>Renovations</span>{" "}
            Done Right
          </h1>

          <p className="text-base text-[#475569] leading-relaxed mb-8">
            ElchinWorks helps GTA homeowners with professional repairs, smart upgrades, and renovation work — on time, on budget, to a high standard.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white"
              style={{ backgroundColor: "var(--brand-blue)" }}
            >
              Get Free Estimate
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#0f172a] border border-[#cbd5e1] bg-white"
            >
              View Services
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {["Reliable Workmanship", "Clear Communication", "Quality Results"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "var(--brand-blue)" }}
                  strokeWidth={2}
                />
                <span className="text-sm text-[#475569] font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Full-width stacked image */}
        <div className="relative w-full" style={{ height: "360px" }}>
          <Image
            src="/images/hero_image.webp"
            alt="Professional home renovation by ElchinWorks"
            fill
            priority
            className="object-cover object-[60%_center]"
            sizes="100vw"
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-[3px]"
            style={{ backgroundColor: "var(--brand-blue)" }}
          />
        </div>
      </section>
    </>
  );
}
