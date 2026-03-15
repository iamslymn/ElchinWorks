import { MessageSquare, ClipboardList, CheckSquare } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";

const steps = [
  {
    icon: MessageSquare,
    title: "Tell Us About Your Project",
    description:
      "Reach out by phone, email, or our contact form. Describe the work you need and we'll get back to you quickly to discuss the details.",
  },
  {
    icon: ClipboardList,
    title: "Get a Clear Estimate",
    description:
      "We assess the scope of your project and provide a straightforward estimate with no hidden costs or vague pricing.",
  },
  {
    icon: CheckSquare,
    title: "We Complete the Work Professionally",
    description:
      "Our team arrives on time, works efficiently, and finishes your project to a high standard — leaving your home clean and ready.",
  },
];

export function HowWeWork() {
  return (
    <section style={{ backgroundColor: "var(--brand-navy)" }} className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="The Process"
          title="How We Work"
          subtitle="Getting your home project done shouldn't be complicated. Here's how ElchinWorks makes it simple."
          className="mb-16 [&_h2]:text-white [&_p]:text-white/55 [&_span]:text-[#93c5fd]"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/10">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className={`p-8 lg:p-10 ${index < steps.length - 1 ? "border-b md:border-b-0 md:border-r border-white/10" : ""}`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(30,58,138,0.5)", border: "1px solid rgba(37,99,235,0.4)" }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: "#93c5fd" }}
                      strokeWidth={1.75}
                    />
                  </div>
                  <span
                    className="text-3xl font-black leading-none"
                    style={{ color: "rgba(255,255,255,0.08)" }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mb-3 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
