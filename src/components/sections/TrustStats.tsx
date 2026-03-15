import { Shield, Clock, Award, ThumbsUp } from "lucide-react";
import { StatCard } from "@/components/shared/StatCard";

const stats = [
  {
    icon: Award,
    title: "Experienced Craftsmanship",
    description: "Years of hands-on experience across repairs, renovations, and finishing work done to a high standard.",
  },
  {
    icon: Clock,
    title: "Fast Response",
    description: "We respond to inquiries promptly and work to schedule your project without unnecessary delays.",
  },
  {
    icon: Shield,
    title: "Clean & Professional",
    description: "We treat your home with respect — tidy workspaces, punctual arrivals, and clear communication throughout.",
  },
  {
    icon: ThumbsUp,
    title: "Customer Satisfaction",
    description: "Our work speaks for itself. Homeowners across the GTA trust ElchinWorks for reliable, quality service.",
  },
];

export function TrustStats() {
  return (
    <section className="py-16 lg:py-20 border-y border-[#e2e8f0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-10 max-w-md mx-auto">
          Here&apos;s what homeowners across the GTA can expect when they work with ElchinWorks.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-1 divide-x divide-y lg:divide-y-0 divide-[#e2e8f0]">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
