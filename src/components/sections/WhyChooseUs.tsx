import { UserCheck, FileText, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";

const features = [
  {
    icon: UserCheck,
    title: "Skilled & Reliable",
    description:
      "ElchinWorks brings real expertise to every project — whether it's a small repair or a complete room renovation. We show up when we say we will, and we finish what we start.",
  },
  {
    icon: FileText,
    title: "Clear Estimates",
    description:
      "No surprises, no vague quotes. Before any work begins, you receive a straightforward estimate covering the scope, timeline, and cost so you can make a confident decision.",
  },
  {
    icon: Sparkles,
    title: "Clean, Respectful Service",
    description:
      "Your home is treated with care. We keep work areas tidy, minimize disruption to your daily routine, and leave every space cleaner than we found it.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Why ElchinWorks"
          title="What Sets Us Apart"
          subtitle="We believe in doing honest work, communicating clearly, and delivering results that last. That's the foundation of everything we do."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#e2e8f0]">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`p-8 lg:p-10 bg-white ${index < features.length - 1 ? "border-b md:border-b-0 md:border-r border-[#e2e8f0]" : ""}`}
              >
                <div
                  className="w-11 h-11 flex items-center justify-center mb-5"
                  style={{ backgroundColor: "rgba(30,58,138,0.08)" }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: "var(--brand-blue)" }}
                    strokeWidth={1.75}
                  />
                </div>
                <h3 className="text-lg font-bold text-[#0f172a] mb-3 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
