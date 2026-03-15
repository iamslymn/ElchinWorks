import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Get a Free Estimate",
  description:
    "Contact ElchinWorks to request a free estimate for your home repair or renovation project. Serving the Greater Toronto Area — fast response, clear quotes.",
};

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(416) 555-0001",
    href: "tel:+14165550001",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@elchinworks.ca",
    href: "mailto:hello@elchinworks.ca",
  },
  {
    icon: MapPin,
    label: "Service Area",
    value: "Toronto & GTA, Ontario",
    href: "/service-areas",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Sat, 8am – 6pm",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 lg:py-20 bg-[#f8fafc] border-b border-[#e2e8f0]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-4"
                style={{ color: "var(--brand-blue)" }}
              >
                Get In Touch
              </span>
              <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight text-[#0f172a] mb-4">
                Request a Free Estimate
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed">
                Fill out the form below and we&apos;ll be in touch within one business day. No commitment required.
              </p>
            </div>
          </div>
        </section>

        {/* Contact section */}
        <section className="py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
              {/* Form */}
              <div className="lg:col-span-3">
                <ContactForm />
              </div>

              {/* Contact Info */}
              <div className="lg:col-span-2">
                <SectionHeading
                  label="Contact Info"
                  title="Reach Us Directly"
                  align="left"
                />
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed mb-8">
                  Prefer to reach out directly? Give us a call or drop us an email — we typically respond within a few hours during business days.
                </p>

                <div className="space-y-3">
                  {contactInfo.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-start gap-4 p-4 bg-[#f8fafc] border border-[#e2e8f0]"
                      >
                        <div
                          className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: "rgba(30,58,138,0.08)" }}
                        >
                          <Icon
                            className="w-4 h-4"
                            style={{ color: "var(--brand-blue)" }}
                            strokeWidth={1.75}
                          />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">
                            {item.label}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="text-sm font-semibold text-[#0f172a] transition-colors duration-200 mt-0.5 block"
                              style={{ color: "var(--brand-navy)" }}
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-sm font-semibold text-[#0f172a] mt-0.5">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Service area note */}
                <div
                  className="mt-8 p-5"
                  style={{ backgroundColor: "var(--brand-navy)" }}
                >
                  <p className="text-sm font-bold text-white mb-1">Serving the GTA</p>
                  <p className="text-xs text-white/50 leading-relaxed">
                    We serve Toronto, Mississauga, North York, Scarborough, Etobicoke, Vaughan, and surrounding areas. Contact us to confirm availability for your location.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
