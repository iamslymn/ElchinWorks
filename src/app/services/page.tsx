import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Services | Home Repairs & Renovations",
  description:
    "Explore ElchinWorks' full range of home services — handyman repairs, interior renovations, drywall, painting, flooring, bathroom upgrades, and more across the Greater Toronto Area.",
};

const services = [
  {
    id: "handyman",
    image: "/images/handyman.webp",
    title: "Handyman Repairs",
    description:
      "Dependable day-to-day repairs that keep your home safe, functional, and well-maintained without the stress of finding a specialist for every small job.",
    tasks: [
      "Door & window repairs",
      "Fixture replacement",
      "Caulking & weatherstripping",
      "Minor plumbing fixes",
      "Wall patching & touch-ups",
      "General home maintenance",
    ],
  },
  {
    id: "renovations",
    image: "/images/interior_renovations.webp",
    title: "Interior Renovations",
    description:
      "Thoughtful interior renovation work that transforms underused or outdated spaces into rooms you actually enjoy being in.",
    tasks: [
      "Living room & bedroom updates",
      "Basement finishing",
      "Open concept modifications",
      "Feature walls",
      "Storage additions",
      "Full room refresh",
    ],
  },
  {
    id: "drywall",
    image: "/images/Drywall%20%26%20Painting.jpg",
    title: "Drywall & Painting",
    description:
      "Professional drywall installation, repair, and painting work with smooth finishes and clean lines — the kind of results that make a real difference to how a room looks and feels.",
    tasks: [
      "Drywall installation",
      "Patching & repair",
      "Taping & mudding",
      "Interior painting",
      "Ceiling work",
      "Texture matching",
    ],
  },
  {
    id: "flooring",
    image: "/images/Flooring%20%26%20Trim.webp",
    title: "Flooring & Trim",
    description:
      "Flooring and trim installation done with precision — clean edges, level surfaces, and lasting results that give your home a polished, finished look throughout.",
    tasks: [
      "Hardwood installation",
      "Laminate & LVP flooring",
      "Subfloor repair",
      "Baseboard & door trim",
      "Quarter round & casing",
      "Stair nosing",
    ],
  },
  {
    id: "bathroom",
    image: "/images/Bathroom%20Upgrades.jpg",
    title: "Bathroom Upgrades",
    description:
      "Practical bathroom improvements — from a single fixture replacement to a full upgrade — completed cleanly, efficiently, and to a high finish standard.",
    tasks: [
      "Tile installation & repair",
      "Vanity & mirror installation",
      "Toilet & faucet replacement",
      "Shower enclosures",
      "Caulking & grouting",
      "Accessory installation",
    ],
  },
  {
    id: "installations",
    image: "/images/Installations%20%26%20Finishing.webp",
    title: "Installations & Finishing",
    description:
      "The finishing details that complete a space — shelving, doors, cabinetry, lighting, and other installations handled with care and attention to fit.",
    tasks: [
      "Shelving & storage systems",
      "Door installation & hanging",
      "Cabinet installation",
      "Light fixture installation",
      "Hardware & accessories",
      "TV mounting & runs",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>

        {/* ── Hero: full-bleed photo background ───────────────────────── */}
        <section className="relative overflow-hidden" style={{ minHeight: "52vh", paddingTop: "80px" }}>
          {/* Background image */}
          <Image
            src="/images/our%20services2.webp"
            alt="ElchinWorks professional home services"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />

          {/* Dark overlay for text legibility */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to right, rgba(15,23,42,0.82) 0%, rgba(15,23,42,0.65) 50%, rgba(15,23,42,0.35) 100%)",
            }}
          />

          {/* Blue accent bar at bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[3px] z-10"
            style={{ backgroundColor: "var(--brand-blue)" }}
          />

          {/* Content */}
          <div
            className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center"
            style={{ minHeight: "calc(52vh - 80px)" }}
          >
            <div className="max-w-2xl py-14 lg:py-20">
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-5"
                style={{ color: "#93c5fd" }}
              >
                What We Offer
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white mb-5">
                Our Services
              </h1>
              <p className="text-base sm:text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "rgba(255,255,255,0.70)" }}>
                From small repairs to full renovations, ElchinWorks handles the home improvement work that GTA homeowners need — professionally, cleanly, and with honest pricing.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "var(--brand-blue)" }}
              >
                Request an Estimate
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── All Services: image cards ────────────────────────────────── */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="All Services"
              title="Everything We Handle"
              subtitle="Browse our full service offering below. Each service is backed by experienced tradespeople who take pride in the quality of their work."
              className="mb-14"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#e2e8f0]">
              {services.map((service) => (
                <div
                  key={service.id}
                  id={service.id}
                  className="group bg-white flex flex-col overflow-hidden transition-shadow duration-200 hover:shadow-[0_4px_24px_rgba(30,58,138,0.10)]"
                >
                  {/* Image */}
                  <div className="relative w-full overflow-hidden" style={{ height: "200px" }}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {/* Bottom fade into card content */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none"
                      style={{ background: "linear-gradient(to top, #ffffff, transparent)" }}
                    />
                    {/* Blue left accent on hover */}
                    <div
                      className="absolute top-0 left-0 bottom-0 w-[3px] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top z-10"
                      style={{ backgroundColor: "var(--brand-blue)" }}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-6">
                    <h3 className="text-base font-bold text-[#0f172a] mb-2 tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <ul className="mt-auto space-y-1.5 border-t border-[#e2e8f0] pt-4">
                      {service.tasks.map((task) => (
                        <li key={task} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span
                            className="mt-2 w-1.5 h-1.5 flex-shrink-0"
                            style={{ backgroundColor: "var(--brand-blue)" }}
                          />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
