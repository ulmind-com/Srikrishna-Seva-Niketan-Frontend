import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";
import { settingsQ } from "@/lib/api/queries";

const FEATURES = [
  { icon: HeartHandshake, label: "Personalized Care Plans" },
  { icon: ShieldCheck, label: "Hospital-Grade Equipment & Setup" },
  { icon: Users, label: "Trusted & Experienced Nursing Team" },
  { icon: Clock, label: "24/7 Shifts & Flexible Hours" },
];

export function BestCareBannerSection() {
  const { data: settings } = useQuery(settingsQ());

  return (
    <section className="bg-white py-6 lg:py-10">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#076e50] via-[#066348] to-[#044e39] text-white shadow-[0_24px_60px_-24px_rgba(6,122,88,0.45)]">
          {/* Organic Wave SVG Shapes on the Left behind the Nurse Cutout */}
          <svg
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-full md:w-[58%]"
            viewBox="0 0 680 340"
            preserveAspectRatio="xMinYMid slice"
            aria-hidden
          >
            <path
              d="M0 0 H390 C350 90, 320 215, 250 340 H0 Z"
              fill="#199e75"
              fillOpacity="0.55"
            />
            <path
              d="M0 70 C110 55, 195 110, 240 215 C270 285, 290 320, 315 340 H0 Z"
              fill="#35c295"
              fillOpacity="0.45"
            />
            <circle
              cx="85"
              cy="285"
              r="110"
              fill="#4dd6aa"
              fillOpacity="0.28"
            />
          </svg>

          <div className="relative z-10 grid items-center gap-8 px-6 pt-8 pb-8 sm:px-10 lg:grid-cols-12 lg:py-0">
            {/* Left Portrait Cutout */}
            <div className="lg:col-span-4 flex items-end justify-center lg:justify-start self-end">
              <img
                src="/assets/redesign/nurse-2-cutout.png"
                alt="Verified Male ICU Nurse — Srikrishna Seva Niketan"
                className="max-h-[260px] lg:max-h-[295px] w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.28)]"
              />
            </div>

            {/* Middle Text & CTA */}
            <div className="lg:col-span-4 lg:py-10 text-center lg:text-left">
              <h2 className="font-display text-2xl sm:text-[30px] font-extrabold leading-[1.18] text-white">
                {settings?.cta_title || "Choose Best Care for Your Health"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                {settings?.cta_description ||
                  "Book home nursing today and take the first step toward safer, faster recovery at home. Our clinical care team is ready 24/7."}
              </p>
              <div className="mt-6">
                <Link
                  to="/booking"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white hover:bg-[#effaf5] px-6 text-xs sm:text-sm font-bold text-[#066348] shadow-md transition-all hover:-translate-y-0.5"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right 4 Features */}
            <div className="lg:col-span-4 lg:py-8 space-y-3.5">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.label}
                    className="flex items-center gap-3.5 text-left"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15 text-white border border-white/15">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white leading-snug">
                      {feat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
