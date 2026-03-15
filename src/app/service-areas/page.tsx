import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Info } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AreaCard } from "@/components/shared/AreaCard";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Service Areas | ElchinWorks",
  description:
    "ElchinWorks serves homeowners across the Greater Toronto Area including Toronto, Mississauga, North York, Scarborough, Etobicoke, Vaughan, and more. Contact us to confirm availability.",
};

const primaryAreas = [
  { name: "Toronto", note: "All neighbourhoods" },
  { name: "Mississauga", note: "Full coverage" },
  { name: "North York", note: "Full coverage" },
  { name: "Scarborough", note: "Full coverage" },
  { name: "Etobicoke", note: "Full coverage" },
  { name: "Vaughan", note: "Full coverage" },
];

const extendedAreas = [
  "Brampton",
  "Markham",
  "Richmond Hill",
  "Oakville",
  "Thornhill",
  "Woodbridge",
  "Ajax",
  "Pickering",
  "Burlington",
  "Milton",
];

export default function ServiceAreasPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-[#f8fafc] border-b border-[#e2e8f0]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-4"
                style={{ color: "var(--brand-blue)" }}
              >
                Where We Work
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-[#0f172a] mb-5">
                Service Areas
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-7">
                ElchinWorks serves homeowners across the Greater Toronto Area and surrounding communities. Local service, professional results.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: "var(--brand-blue)" }}
              >
                Check Availability
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Primary Areas */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="Core Coverage"
              title="Primary Service Areas"
              subtitle="These are the communities where we work most frequently. We know these areas well and can respond to new projects quickly."
              className="mb-12"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#e2e8f0] mb-16">
              {primaryAreas.map((area) => (
                <div
                  key={area.name}
                  className="flex items-center gap-4 bg-white p-5 hover:bg-[#f0f4ff] transition-colors duration-200"
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(30,58,138,0.08)" }}
                  >
                    <MapPin
                      className="w-4 h-4"
                      style={{ color: "var(--brand-blue)" }}
                      strokeWidth={1.75}
                    />
                  </div>
                  <div>
                    <p className="font-bold text-[#0f172a] tracking-tight">{area.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{area.note}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Extended Areas */}
            <SectionHeading
              label="Extended Coverage"
              title="We Also Serve"
              subtitle="Our coverage extends to many surrounding communities. Availability may vary by project type and location."
              className="mb-10"
            />

            <div className="flex flex-wrap gap-2 justify-center mb-10">
              {extendedAreas.map((area) => (
                <AreaCard key={area} name={area} />
              ))}
            </div>

            {/* Availability note */}
            <div className="max-w-xl mx-auto">
              <div className="flex gap-3 bg-[#f0f4ff] border border-[#bfdbfe] p-5">
                <Info
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                  style={{ color: "var(--brand-blue)" }}
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-sm font-bold text-[#0f172a] mb-1 tracking-tight">
                    Not Sure We Cover Your Area?
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Service availability depends on project type and location. Contact us to confirm availability before requesting an estimate — we&apos;re happy to discuss your needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="pb-20 lg:pb-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="w-full border border-[#e2e8f0] flex items-center justify-center"
              style={{ height: "320px", background: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)" }}
            >
              <div className="text-center p-8">
                <MapPin
                  className="w-10 h-10 mx-auto mb-3 opacity-30"
                  style={{ color: "#1e3a8a" }}
                  strokeWidth={1}
                />
                <p className="text-sm text-[#1e3a8a]/60 font-medium">Service Area Map</p>
                <p className="text-xs text-[#3b82f6]/50 mt-1">Embed Google Maps here</p>
              </div>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
