import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  Baby,
  Heart,
  HeartHandshake,
  Package,
  ShieldPlus,
  Stethoscope,
} from "lucide-react";
import { categoriesQ } from "@/lib/api/queries";

const FALLBACK_SERVICES = [
  {
    title: "Home Nursing Care",
    description: "Injections, wound dressing & post-op care",
    to: "/nursing-care",
    icon: Stethoscope,
  },
  {
    title: "ICU Setup at Home",
    description: "Ventilator, monitor & 24/7 critical nurses",
    to: "/icu-setup",
    icon: Activity,
  },
  {
    title: "Elderly & Senior Care",
    description: "Compassionate daily assisted living support",
    to: "/elderly-care",
    icon: HeartHandshake,
  },
  {
    title: "Mother & Baby Care",
    description: "Postnatal recovery & newborn nursing care",
    to: "/mother-baby-care",
    icon: Baby,
  },
  {
    title: "Physiotherapy",
    description: "In-home orthopedic & neuro rehabilitation",
    to: "/physiotherapy",
    icon: ShieldPlus,
  },
  {
    title: "Medical Equipment",
    description: "Hospital beds, oxygen & BiPAP on rent",
    to: "/medical-equipment",
    icon: Package,
  },
];

function resolveServiceRouteAndIcon(name: string, slug?: string | null) {
  const lower = `${name} ${slug || ""}`.toLowerCase();
  if (lower.includes("icu")) return { to: "/icu-setup", icon: Activity };
  if (lower.includes("elder")) return { to: "/elderly-care", icon: HeartHandshake };
  if (lower.includes("mother") || lower.includes("baby"))
    return { to: "/mother-baby-care", icon: Baby };
  if (lower.includes("physio")) return { to: "/physiotherapy", icon: ShieldPlus };
  if (lower.includes("equip")) return { to: "/medical-equipment", icon: Package };
  if (lower.includes("infection"))
    return { to: "/infection-control-nurse", icon: ShieldPlus };
  if (lower.includes("nursing")) return { to: "/nursing-care", icon: Stethoscope };
  return {
    to: slug ? `/services/${slug}` : "/services",
    icon: Stethoscope,
  };
}

export function HomeServicesShowcase() {
  const { data } = useQuery(categoriesQ({ limit: 8 }));
  const cats = data?.items ?? [];

  const serviceCards =
    cats.length >= 4
      ? cats.slice(0, 6).map((c) => {
          const { to, icon } = resolveServiceRouteAndIcon(c.name, c.slug);
          return {
            title: c.name,
            description:
              (c.description || "Hospital-grade home care by verified staff")
                .slice(0, 48) +
              (c.description && c.description.length > 48 ? "…" : ""),
            to,
            icon,
          };
        })
      : FALLBACK_SERVICES;

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Left Featured Nurse Card */}
          <div className="lg:col-span-5 relative overflow-hidden rounded-3xl border border-[#e1efe8] min-h-[340px] shadow-[0_16px_40px_-18px_rgba(6,122,88,0.2)]">
            <img
              src="/assets/redesign/services-nurse.jpg"
              alt="Compassionate Home Nurse"
              className="h-full w-full object-cover object-top"
            />
            {/* Floating White Glass Badge matching CareWell reference */}
            <div className="absolute top-6 right-6 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-3 shadow-lg border border-[#e2f2ea] flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e7f8f0] text-[#067a58]">
                <Heart className="h-4 w-4 fill-current" />
              </span>
              <div className="leading-tight">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#067a58]">
                  Compassionate
                </div>
                <div className="text-xs font-semibold text-[#10241d]">
                  Care Always
                </div>
              </div>
            </div>
          </div>

          {/* Right Soft Mint Panel with 6 Service Cards */}
          <div className="lg:col-span-7 rounded-3xl border border-[#dff2e8] bg-[#f1faf6] p-6 sm:p-8 lg:p-9 flex flex-col justify-center">
            <h2 className="font-display text-2xl sm:text-[30px] font-extrabold text-[#10241d]">
              Comprehensive{" "}
              <span className="text-[#067a58]">Nursing Services</span>
            </h2>
            <p className="mt-2 text-sm text-[#526861] max-w-2xl">
              We offer a wide range of home healthcare services tailored to your
              family&apos;s needs — from daily nursing visits to full ICU setup.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {serviceCards.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    to={item.to}
                    className="group rounded-2xl border border-[#e2f0e8] bg-white p-4 shadow-[0_6px_20px_-12px_rgba(6,122,88,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9edcc0] hover:shadow-md"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e7f8f0] text-[#067a58] group-hover:bg-[#067a58] group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3.5 text-sm font-bold text-[#10241d] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#607770] leading-relaxed">
                      {item.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
