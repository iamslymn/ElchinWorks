import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";

const services = [
  {
    image: "/images/handyman.webp",
    title: "Handyman Repairs",
    description:
      "From minor fixes to ongoing maintenance, we handle the repairs that keep your home in top condition.",
    href: "/services#handyman",
  },
  {
    image: "/images/interior_renovations.webp",
    title: "Interior Renovations",
    description:
      "Transform living spaces with thoughtful renovations that improve both function and feel of your home.",
    href: "/services#renovations",
  },
  {
    image: "/images/Drywall%20%26%20Painting.jpg",
    title: "Drywall & Painting",
    description:
      "Clean drywall installation, patching, and painting with a smooth, professional finish every time.",
    href: "/services#drywall",
  },
  {
    image: "/images/Flooring%20%26%20Trim.webp",
    title: "Flooring & Trim",
    description:
      "Hardwood, laminate, LVP, and trim installation with precise fitting and clean edges throughout.",
    href: "/services#flooring",
  },
  {
    image: "/images/Bathroom%20Upgrades.jpg",
    title: "Bathroom Upgrades",
    description:
      "Practical bathroom improvements — tile work, fixtures, vanities, and more, done cleanly and efficiently.",
    href: "/services#bathroom",
  },
  {
    image: "/images/Installations%20%26%20Finishing.webp",
    title: "Installations & Finishing",
    description:
      "Shelving, doors, cabinetry, lighting, and finish work that gives your spaces a polished, complete look.",
    href: "/services#installations",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="What We Do"
          title="Our Services"
          subtitle="From quick repairs to full renovations, we cover the home improvement work that matters most to GTA homeowners."
          className="mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#e2e8f0]">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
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
                <div
                  className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none"
                  style={{ background: "linear-gradient(to top, #ffffff, transparent)" }}
                />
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
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold tracking-tight transition-opacity hover:opacity-70"
            style={{ color: "var(--brand-blue)" }}
          >
            See All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
