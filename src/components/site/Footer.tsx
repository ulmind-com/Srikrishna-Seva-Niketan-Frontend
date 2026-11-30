import type { ComponentType } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Mail, MapPin, Phone } from "lucide-react";
import { categoriesQ, settingsQ, socialQ } from "@/lib/api/queries";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.015 3.015 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.498 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.377.55 9.377.55s7.505 0 9.377-.55a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Equipment", to: "/medical-equipment" },
  { label: "About Us", to: "/about" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

export function Footer() {
  const { data: settings } = useQuery(settingsQ());
  const { data: social } = useQuery(socialQ());
  const { data: categoriesData } = useQuery(categoriesQ({ limit: 8 }));

  const rawName = settings?.website_name;
  const name =
    !rawName || rawName.toLowerCase().includes("nupun")
      ? "Srikrishna Seva Niketan"
      : rawName;

  const categories = categoriesData?.items ?? [];
  const serviceLinks =
    categories.length > 0
      ? categories.slice(0, 6).map((c) => ({
          label: c.name,
          to: `/services/${c.slug}`,
        }))
      : [
          { label: "Home Nursing Care", to: "/nursing-care" },
          { label: "ICU Setup at Home", to: "/icu-setup" },
          { label: "Elderly Care", to: "/elderly-care" },
          { label: "Mother & Baby Care", to: "/mother-baby-care" },
          { label: "Physiotherapy", to: "/physiotherapy" },
          { label: "Medical Equipment", to: "/medical-equipment" },
        ];

  const phone = settings?.phone || "+91 85378 61040";
  const email = settings?.email || "support@srikrishnasevaniketan.in";
  const address =
    settings?.address || "Salt Lake, Sector V & Park Street, Kolkata 700012";

  return (
    <footer className="bg-white border-t border-[#dce8f6]">
      <div className="container-x py-12 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/logo.png"
                alt={name}
                className="h-11 w-11 rounded-xl object-contain"
              />
              <div>
                <div className="font-display text-lg font-bold text-[#0b4a8b]">
                  {name}
                </div>
                <div className="text-xs text-[#576b82]">
                  Home Healthcare &amp; Nursing
                </div>
              </div>
            </Link>
            <p className="text-sm text-[#576b82] leading-relaxed max-w-xs">
              {settings?.footer_description ||
                "Compassionate care. Healthier lives at home — verified nurses, therapists and hospital-grade support."}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#0f2238] mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#576b82] hover:text-[#0b4a8b] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#0f2238] mb-4">Our Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#576b82] hover:text-[#0b4a8b] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#0f2238] mb-4">Get in Touch</h3>
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="flex items-start gap-2.5 text-sm text-[#576b82] hover:text-[#0b4a8b]"
            >
              <Phone className="h-4 w-4 text-[#0b4a8b] shrink-0 mt-0.5" />
              <span>{phone}</span>
            </a>
            <a
              href={`mailto:${email}`}
              className="flex items-start gap-2.5 text-sm text-[#576b82] hover:text-[#0b4a8b]"
            >
              <Mail className="h-4 w-4 text-[#0b4a8b] shrink-0 mt-0.5" />
              <span className="break-all">{email}</span>
            </a>
            <div className="flex items-start gap-2.5 text-sm text-[#576b82]">
              <MapPin className="h-4 w-4 text-[#0b4a8b] shrink-0 mt-0.5" />
              <span>{address}</span>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <SocialBtn Icon={FacebookIcon} href={social?.facebook} label="Facebook" />
              <SocialBtn Icon={InstagramIcon} href={social?.instagram} label="Instagram" />
              <SocialBtn Icon={LinkedinIcon} href={social?.linkedin} label="LinkedIn" />
              <SocialBtn Icon={YoutubeIcon} href={social?.youtube} label="YouTube" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Royal Blue Bar with Designed & Developed by Ulmind */}
      <div className="bg-[#083a6e] text-white">
        <div className="container-x py-4 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-white/90">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <span>
              &copy; {new Date().getFullYear()} {name}. All Rights Reserved.
            </span>
            <span className="text-white/35">|</span>
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/35">|</span>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>

          <a
            href="https://www.ulmind.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 font-medium text-white/95"
          >
            <span className="opacity-85 transition-opacity group-hover:opacity-100">
              Designed and Developed by
            </span>
            <img
              src="/assets/ulmind.webp"
              alt="Ulmind"
              className="h-9 sm:h-10 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

function SocialBtn({
  Icon,
  href,
  label,
}: {
  Icon: ComponentType<{ className?: string }>;
  href?: string | null;
  label: string;
}) {
  return (
    <a
      href={href || "#"}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="grid h-8 w-8 place-items-center rounded-lg bg-[#e7f1fc] text-[#0b4a8b] hover:bg-[#0b4a8b] hover:text-white transition-colors"
    >
      <Icon className="h-3.5 w-3.5" />
    </a>
  );
}
