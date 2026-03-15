import { SectionHeading } from "@/components/shared/SectionHeading";
import { TestimonialCard } from "@/components/shared/TestimonialCard";

const testimonials = [
  {
    name: "Sarah M.",
    location: "North York, ON",
    text: "ElchinWorks did a fantastic job renovating our main bathroom. Everything was done cleanly and on schedule. The estimate was accurate, no surprises. I'd recommend them without hesitation.",
    rating: 5,
  },
  {
    name: "James T.",
    location: "Mississauga, ON",
    text: "We hired ElchinWorks for drywall repairs and painting in two rooms. Excellent attention to detail, professional crew, and the finished result was exactly what we wanted. Great experience.",
    rating: 5,
  },
  {
    name: "Linda K.",
    location: "Toronto, ON",
    text: "From the first call to the final walkthrough, everything was straightforward and professional. They repaired our floors, installed new trim, and the space looks completely transformed. Very happy.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="What Clients Say"
          title="Trusted by Homeowners Across the GTA"
          subtitle="Here's what a few of our customers had to say about working with ElchinWorks."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#e2e8f0]">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
