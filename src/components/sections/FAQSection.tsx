import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What types of home repair services do you offer?",
    answer:
      "ElchinWorks handles a broad range of home repairs, including drywall patching, painting, flooring repairs, door and window fixes, fixture replacements, and general maintenance. If you have a repair need, it's worth reaching out — we're happy to let you know if it falls within our scope.",
  },
  {
    question: "Do you provide renovation services for bathrooms and interiors?",
    answer:
      "Yes. We offer bathroom upgrades including tile work, vanity installation, and fixture replacement, as well as broader interior renovation work such as room updates, trim, flooring, and layout improvements.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We serve the Greater Toronto Area including Toronto, Mississauga, North York, Scarborough, Etobicoke, Vaughan, Brampton, Markham, Richmond Hill, and Oakville. Contact us to confirm availability for your specific location.",
  },
  {
    question: "How do I request an estimate?",
    answer:
      "You can request a free estimate by filling out our contact form, emailing us at hello@elchinworks.ca, or calling us directly. We'll get back to you promptly to discuss your project and provide a clear, written estimate.",
  },
  {
    question: "Do you handle small jobs as well as larger projects?",
    answer:
      "Absolutely. We work on projects of all sizes — from a single repair or installation to full room renovations. We treat every job with the same level of care and professionalism, regardless of scale.",
  },
];

export function FAQSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#f8fafc]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="FAQ"
          title="Frequently Asked Questions"
          subtitle="Have questions? Here are answers to the things homeowners ask most."
          className="mb-12"
        />

        <Accordion multiple={false} className="space-y-0 border border-[#e2e8f0]">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={index}
              className={`bg-white px-5 ${index < faqs.length - 1 ? "border-b border-[#e2e8f0]" : ""} data-open:border-l-2 data-open:border-l-[#1e3a8a]`}
            >
              <AccordionTrigger className="text-sm font-bold text-[#0f172a] py-4 hover:no-underline text-left tracking-tight">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
