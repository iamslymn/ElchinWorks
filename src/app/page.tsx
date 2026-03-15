import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustStats } from "@/components/sections/TrustStats";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { ServiceAreasSection } from "@/components/sections/ServiceAreasSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "ElchinWorks | Home Repairs & Renovations in the GTA",
  description:
    "ElchinWorks delivers reliable home repairs, handyman services, and renovations across the Greater Toronto Area. Trusted local contractors — clear estimates, quality workmanship, professional service.",
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStats />
        <ServicesSection />
        <WhyChooseUs />
        <GalleryPreview />
        <HowWeWork />
        <ServiceAreasSection />
        <Testimonials />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
