import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AreaCard } from "@/components/shared/AreaCard";

const areas = [
  "Toronto",
  "Mississauga",
  "North York",
  "Scarborough",
  "Etobicoke",
  "Vaughan",
  "Brampton",
  "Markham",
  "Richmond Hill",
  "Oakville",
];

export function ServiceAreasSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Where We Work"
          title="Service Areas"
          subtitle="ElchinWorks serves homeowners across the Greater Toronto Area and surrounding communities."
          className="mb-12"
        />

        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {areas.map((area) => (
            <AreaCard key={area} name={area} />
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mb-6">
          Not sure if we cover your area? Contact us to confirm availability for your project.
        </p>

        <div className="text-center">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-2 text-sm font-bold transition-opacity hover:opacity-70"
            style={{ color: "var(--brand-blue)" }}
          >
            View All Service Areas
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
