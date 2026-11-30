import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Clock,
  HeartHandshake,
  Play,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { settingsQ, videosQ } from "@/lib/api/queries";
import { VideoPlayerModal } from "@/components/site/VideoPlayerModal";
import type { Video } from "@/lib/api/types";

const TRUST_HIGHLIGHTS = [
  { icon: Stethoscope, label: "Experienced Nurses" },
  { icon: ShieldCheck, label: "Hospital-Grade Care" },
  { icon: HeartHandshake, label: "Affordable Packages" },
  { icon: Clock, label: "24/7 Support" },
];

export function CareHeroSection() {
  const { data: settings } = useQuery(settingsQ());
  const { data: videosData } = useQuery(videosQ({ limit: 4 }));
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  const firstVideo = videosData?.items?.[0] ?? null;

  const badge = settings?.hero_subtitle || "Your Health, Our Priority";
  const headline =
    settings?.hero_headline || "Trusted Nursing Care for a Healthier Tomorrow";
  const description =
    settings?.hero_description ||
    "At Srikrishna Seva Niketan, we provide comprehensive home healthcare and nursing services with compassion, clinical expertise, and hospital-grade support to keep you and your loved ones safe.";

  // Split headline neatly to highlight the final two words in emerald like the design
  const words = headline.trim().split(/\s+/);
  const splitIdx = Math.max(1, words.length - 2);
  const leadWords = words.slice(0, splitIdx).join(" ");
  const accentWords = words.slice(splitIdx).join(" ");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f2fbf7] via-[#e4f7ee] to-[#cff0e0]">
      {/* Organic SVG Background Shapes matching CareWell Hero */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 620"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <linearGradient id="heroBlobGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6be1b5" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#1ca87d" stopOpacity="0.32" />
          </linearGradient>
        </defs>
        {/* Top-left subtle soft glow */}
        <circle cx="110" cy="80" r="190" fill="#b8f3da" fillOpacity="0.45" />
        {/* Organic sweeping wave behind the nurse on the right */}
        <path
          d="M780 620 C760 460, 845 310, 1020 265 C1190 222, 1340 140, 1440 60 L1440 620 Z"
          fill="url(#heroBlobGrad)"
        />
        {/* Crisp secondary curved mint accent shape */}
        <path
          d="M950 620 C990 480, 1140 390, 1320 400 C1380 404, 1420 385, 1440 365 L1440 620 Z"
          fill="#2ec191"
          fillOpacity="0.34"
        />
        {/* Floating bottom-right organic pill blob */}
        <path
          d="M1210 560 C1230 485, 1315 445, 1390 470 C1435 485, 1465 545, 1440 620 L1190 620 Z"
          fill="#0b8c66"
          fillOpacity="0.32"
        />
      </svg>

      <div className="container-x relative z-10 pt-10 lg:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Text Column */}
          <div className="lg:col-span-6 pb-8 lg:pb-14">
            <span className="inline-flex items-center rounded-full border border-[#bcead5] bg-[#d9f5e8] px-4 py-1.5 text-xs font-semibold text-[#066d4f]">
              {badge}
            </span>

            <h1 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[50px] font-extrabold leading-[1.12] tracking-tight text-[#10241d]">
              {leadWords}{" "}
              <span className="text-[#067a58]">{accentWords}</span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#4f675f]">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/booking"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#067a58] hover:bg-[#056046] px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(6,122,88,0.55)] transition-all hover:-translate-y-0.5"
              >
                <span>{settings?.hero_cta_primary_text || "Book Appointment"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              {firstVideo ? (
                <button
                  type="button"
                  onClick={() => setActiveVideo(firstVideo)}
                  className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[#cde7da] bg-white hover:bg-[#f4fbf8] px-5 text-sm font-semibold text-[#10241d] shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e6f7ef] text-[#067a58]">
                    <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                  </span>
                  <span>Watch Our Video</span>
                </button>
              ) : (
                <Link
                  to="/services"
                  className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[#cde7da] bg-white hover:bg-[#f4fbf8] px-5 text-sm font-semibold text-[#10241d] shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e6f7ef] text-[#067a58]">
                    <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                  </span>
                  <span>Explore Services</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right Nurse Cutout + Decorative Script */}
          <div className="lg:col-span-6 relative flex items-end justify-center lg:justify-end min-h-[340px] sm:min-h-[410px] lg:min-h-[460px]">
            {/* Top-Right Handwritten Doodle & Script matching screenshot */}
            <div className="hidden sm:flex flex-col items-start absolute top-2 right-0 lg:right-2 z-20 pointer-events-none select-none">
              <svg
                width="92"
                height="32"
                viewBox="0 0 92 32"
                fill="none"
                className="text-[#164538] -mb-1 ml-2"
              >
                <path
                  d="M12 18 C7 12, 13 6, 18 11 C23 6, 29 12, 24 18 L18 24 Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  fill="none"
                />
                <path
                  d="M42 12 L48 6 M46 16 L55 15 M38 8 L37 2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M64 20 C67 13, 75 11, 79 16 C83 21, 78 26, 71 25"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <div
                className="text-[23px] leading-[1.08] font-bold text-[#143b30] -rotate-3"
                style={{ fontFamily: "var(--font-script, cursive)" }}
              >
                Better Care
                <br />
                Brighter Future
              </div>
              <svg
                width="108"
                height="14"
                viewBox="0 0 108 14"
                fill="none"
                className="text-[#067a58] mt-1"
              >
                <path
                  d="M2 8 C34 2, 72 2, 105 9"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Organic Soft White-Mint Oval Backdrop directly behind the Nurse */}
            <div
              aria-hidden
              className="absolute bottom-0 left-1/2 -translate-x-1/2 lg:left-auto lg:right-8 lg:translate-x-0 h-[86%] w-[86%] max-w-[420px] rounded-[46%_54%_38%_62%/52%_44%_56%_48%] bg-gradient-to-b from-white/55 to-[#5cd4a6]/30 blur-[1px]"
            />

            <img
              src="/assets/redesign/hero-nurse-cutout.png"
              alt="Smiling Registered Nurse — Srikrishna Seva Niketan"
              className="relative z-10 max-h-[380px] sm:max-h-[430px] lg:max-h-[465px] w-auto object-contain object-bottom drop-shadow-[0_22px_34px_rgba(6,85,61,0.18)]"
            />
          </div>
        </div>
      </div>

      {/* Bottom Trust Strip */}
      <div className="relative z-10 border-t border-[#c9ecda] bg-gradient-to-r from-[#d9f5e7]/85 via-[#c5efdc]/85 to-[#aee6cd]/85 backdrop-blur-sm">
        <div className="container-x py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 text-[#10241d]"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/85 text-[#067a58] shadow-xs">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold leading-snug">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </section>
  );
}
