import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Home, Users, Award } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "About Us | ElchinWorks",
  description:
    "Learn about ElchinWorks — a professional home repair and renovation company serving the Greater Toronto Area. Built on reliability, honest communication, and quality workmanship.",
};

const values = [
  {
    icon: Award,
    title: "Workmanship",
    description:
      "Every project is completed with care and skill. We don't cut corners, and we don't consider a job done until it meets the standard we'd want in our own homes.",
  },
  {
    icon: Users,
    title: "Communication",
    description:
      "You'll always know where your project stands. We're straightforward about timelines, costs, and any changes — no vague updates or unexpected surprises.",
  },
  {
    icon: Home,
    title: "Reliability",
    description:
      "We show up when we say we will, finish what we start, and stand behind our work. Your home deserves a contractor you can depend on.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-[#f8fafc] border-b border-[#e2e8f0]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-4"
                style={{ color: "var(--brand-blue)" }}
              >
                Our Story
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-[#0f172a] mb-5">
                About ElchinWorks
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                A home services company built on honest work, clear communication, and the kind of craftsmanship that homeowners in the GTA can rely on.
              </p>
            </div>
          </div>
        </section>

        {/* Brand Story */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
              <div>
                <SectionHeading
                  label="Who We Are"
                  title="Built for Homeowners Who Expect More"
                  align="left"
                />
                <div className="mt-6 space-y-4 text-[#475569] leading-relaxed text-sm">
                  <p>
                    ElchinWorks was founded with a straightforward mission: to give GTA homeowners access to skilled, dependable tradespeople who communicate clearly and deliver quality results every time.
                  </p>
                  <p>
                    We understand the frustration of contractors who don't follow through, quotes that balloon without warning, or work that needs to be redone. ElchinWorks is the answer to all of that — a company that does the work it promises, for the price it quotes, and treats your home with the respect it deserves.
                  </p>
                  <p>
                    Whether you need a single repair or a full room renovation, we approach every project with the same level of professionalism and attention to detail.
                  </p>
                </div>

                <ul className="mt-8 space-y-3">
                  {[
                    "Experienced in all aspects of home repair and renovation",
                    "Clear, written estimates before work begins",
                    "Respectful of your home and your schedule",
                    "Locally based, GTA-focused",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-4 h-4 flex-shrink-0 mt-0.5"
                        style={{ color: "var(--brand-blue)" }}
                        strokeWidth={2}
                      />
                      <span className="text-sm text-[#475569]">{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 mt-8 px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:opacity-90"
                  style={{ backgroundColor: "var(--brand-blue)" }}
                >
                  Work With Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="relative">
                <div
                  className="w-full aspect-square flex items-center justify-center border border-[#e2e8f0]"
                  style={{
                    background: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 60%, #93c5fd 100%)",
                  }}
                >
                  <div className="text-center p-8">
                    <Home
                      className="w-20 h-20 mx-auto mb-4 opacity-20"
                      style={{ color: "#1e3a8a" }}
                      strokeWidth={1}
                    />
                    <p className="text-sm text-[#1d4ed8]/60 font-medium">Team / Brand Photo</p>
                    <p className="text-xs text-[#3b82f6]/50 mt-1">Replace with real image</p>
                  </div>
                </div>

                <div
                  className="absolute -bottom-4 -left-4 bg-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.12)] border border-[#e2e8f0]"
                >
                  <p className="text-2xl font-black text-[#0f172a] tracking-tight">GTA</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Based & Serving</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 lg:py-28 bg-[#f8fafc]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="Our Values"
              title="How We Approach Every Project"
              subtitle="Three principles guide everything we do at ElchinWorks."
              className="mb-14"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#e2e8f0]">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.title}
                    className="bg-white p-7"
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
                    <h3 className="text-base font-bold text-[#0f172a] mb-3 tracking-tight">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why homeowners choose ElchinWorks */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div
                className="w-full aspect-video flex items-center justify-center border border-[#e2e8f0]"
                style={{ backgroundColor: "var(--brand-navy)" }}
              >
                <div className="text-center p-8">
                  <p className="text-white/20 text-4xl font-black tracking-tight">
                    ELCHIN<span style={{ color: "var(--brand-blue-light)" }}>WORKS</span>
                  </p>
                  <p className="text-white/20 text-xs mt-3 tracking-widest uppercase">Photo / Brand Visual</p>
                </div>
              </div>

              <div>
                <SectionHeading
                  label="Why Homeowners Choose Us"
                  title="A Contractor You Can Actually Count On"
                  align="left"
                />
                <div className="mt-6 space-y-5">
                  {[
                    {
                      title: "No guesswork on cost",
                      text: "We provide detailed written estimates before any work starts, so you always know what you're paying for.",
                    },
                    {
                      title: "On-time, every time",
                      text: "We respect your schedule. When we commit to a start date, we show up — and we keep you updated throughout.",
                    },
                    {
                      title: "A clean finish you'll be proud of",
                      text: "We take the final result personally. Every project is completed with care, and we clean up properly before we leave.",
                    },
                    {
                      title: "Local and accountable",
                      text: "We're part of the GTA community. Our reputation matters to us, and we stand behind every job we do.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <span
                        className="w-1.5 h-1.5 flex-shrink-0 mt-2"
                        style={{ backgroundColor: "var(--brand-blue)" }}
                      />
                      <div>
                        <p className="text-sm font-bold text-[#0f172a] tracking-tight">{item.title}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
