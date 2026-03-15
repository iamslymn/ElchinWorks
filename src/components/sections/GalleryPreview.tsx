import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";

const projects = [
  {
    src: "/images/kitchen.webp",
    label: "Kitchen Refresh",
    category: "Interior Renovation",
  },
  {
    src: "/images/bathroom.webp",
    label: "Bathroom Upgrade",
    category: "Bathroom Renovation",
  },
  {
    src: "/images/interior_repairs.webp",
    label: "Interior Repairs",
    category: "Drywall & Painting",
  },
  {
    src: "/images/finish_carpentry.webp",
    label: "Finish Carpentry",
    category: "Trim & Flooring",
  },
];

export function GalleryPreview() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <SectionHeading
            label="Our Work"
            title="Featured Projects"
            align="left"
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-70"
            style={{ color: "var(--brand-blue)" }}
          >
            View More Work
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#e2e8f0]">
          {projects.map((project) => (
            <div
              key={project.label}
              className="group relative overflow-hidden cursor-pointer bg-[#0f172a] aspect-[3/4]"
            >
              <Image
                src={project.src}
                alt={project.label}
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />

              {/* Always-on bottom gradient for label legibility */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(15,23,42,0.75) 0%, rgba(15,23,42,0.1) 50%, transparent 100%)",
                }}
              />

              {/* Hover overlay — darkens slightly more */}
              <div className="absolute inset-0 bg-[#0f172a]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Label — always visible */}
              <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                <p className="text-sm font-bold text-white leading-snug">{project.label}</p>
                <p className="text-xs text-white/65 mt-0.5">{project.category}</p>
              </div>

              {/* Hover: blue accent line at bottom */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[3px] z-10 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ backgroundColor: "var(--brand-blue)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
