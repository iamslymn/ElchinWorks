import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

const serviceLinks = [
  { href: "/services#handyman", label: "Handyman Repairs" },
  { href: "/services#renovations", label: "Interior Renovations" },
  { href: "/services#drywall", label: "Drywall & Painting" },
  { href: "/services#flooring", label: "Flooring & Trim" },
  { href: "/services#bathroom", label: "Bathroom Upgrades" },
  { href: "/services#installations", label: "Installations & Finishing" },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--brand-navy)" }} className="text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/logo.svg"
                alt="ElchinWorks"
                width={148}
                height={36}
                className="h-8 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-white/55 leading-relaxed mb-5">
              Professional home repairs, renovations, and handyman services across the Greater Toronto Area.
            </p>
            <p className="text-xs text-white/30">elchinworks.ca</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white/80 mb-4 tracking-widest uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold text-white/80 mb-4 tracking-widest uppercase">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold text-white/80 mb-4 tracking-widest uppercase">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-white/50">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--brand-blue-light)" }} strokeWidth={1.75} />
                <a href="tel:+14165550001" className="hover:text-white transition-colors duration-200">
                  (416) 555-0001
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-white/50">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--brand-blue-light)" }} strokeWidth={1.75} />
                <a href="mailto:hello@elchinworks.ca" className="hover:text-white transition-colors duration-200">
                  hello@elchinworks.ca
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-white/50">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--brand-blue-light)" }} strokeWidth={1.75} />
                <span>Toronto, ON &amp; GTA, Canada</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} ElchinWorks. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Professional Home Services &mdash; Proudly Canadian
          </p>
        </div>
      </div>
    </footer>
  );
}
