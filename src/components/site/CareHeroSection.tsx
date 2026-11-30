import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartHandshake,
  Play,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { settingsQ, videosQ } from "@/lib/api/queries";
import { VideoPlayerModal } from "@/components/site/VideoPlayerModal";
import { useIsMobile } from "@/hooks/use-mobile";
import { imgUrl } from "@/lib/utils";
import type { Video } from "@/lib/api/types";

const TRUST_HIGHLIGHTS = [
  { icon: Stethoscope, label: "Experienced Nurses" },
  { icon: ShieldCheck, label: "Hospital-Grade Care" },
  { icon: HeartHandshake, label: "Affordable Packages" },
  { icon: Clock, label: "24/7 Support" },
];

type HeroSlideItem = {
  id: string;
  badge: string;
  headline: string;
  description: string;
  scriptTop: string;
  scriptBottom: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  isCutout?: boolean;
};

const DEFAULT_HERO_SLIDES: HeroSlideItem[] = [
  {
    id: "slide-1",
    badge: "Your Health, Our Priority",
    headline: "Trusted Nursing Care for a Healthier Tomorrow",
    description:
      "At Srikrishna Seva Niketan, we provide comprehensive home healthcare and nursing services with compassion, clinical expertise, and hospital-grade support.",
    scriptTop: "Better Care",
    scriptBottom: "Brighter Future",
    ctaText: "Book Appointment",
    ctaLink: "/booking",
    image: "/assets/redesign/hero-nurse-cutout.png",
    isCutout: true,
  },
  {
    id: "slide-2",
    badge: "24/7 Critical Support",
    headline: "Hospital-Grade ICU Care in Your Home",
    description:
      "ICU-trained nurses, cardiac monitoring, ventilator & oxygen setup delivered directly to your home in hours with continuous physician coordination.",
    scriptTop: "Expert ICU",
    scriptBottom: "Safe At Home",
    ctaText: "Book ICU Setup",
    ctaLink: "/icu-setup",
    image: "/assets/redesign/nurse-2-cutout.png",
    isCutout: true,
  },
  {
    id: "slide-3",
    badge: "Compassionate Senior Support",
    headline: "Dedicated Elderly Care for Complete Peace",
    description:
      "Warm, vetted care attendants and nurses helping seniors with daily mobility, medication schedules, vitals tracking, and companionship.",
    scriptTop: "Gentle Hands",
    scriptBottom: "Every Day",
    ctaText: "Book Elderly Care",
    ctaLink: "/elderly-care",
    image: "/assets/nurse-hero-mobile-3.webp",
    isCutout: false,
  },
  {
    id: "slide-4",
    badge: "Certified Postnatal Care",
    headline: "Nurturing Support for Mother & Baby",
    description:
      "Experienced maternity & newborn care nurses supporting smooth postnatal recovery, hygiene, feeding guidance, and overnight baby care.",
    scriptTop: "Safe Care",
    scriptBottom: "Happy Families",
    ctaText: "Book Mother Care",
    ctaLink: "/mother-baby-care",
    image: "/assets/nurse-hero-mobile-1.webp",
    isCutout: false,
  },
];

const SLIDE_INTERVAL_MS = 6000;

export function CareHeroSection() {
  const { data: settings } = useQuery(settingsQ());
  const { data: videosData } = useQuery(videosQ({ limit: 4 }));
  const isMobile = useIsMobile();

  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const firstVideo = videosData?.items?.[0] ?? null;

  const slides: HeroSlideItem[] = useMemo(() => {
    const baseBadge = settings?.hero_subtitle || DEFAULT_HERO_SLIDES[0].badge;
    const baseHeadline =
      settings?.hero_headline || DEFAULT_HERO_SLIDES[0].headline;
    const baseDesc =
      settings?.hero_description || DEFAULT_HERO_SLIDES[0].description;
    const baseCta =
      settings?.hero_cta_primary_text || DEFAULT_HERO_SLIDES[0].ctaText;

    // 1. Custom structured slides from Admin Panel (`home_hero.slides`)
    const configuredSlides = settings?.home_hero?.slides ?? [];
    if (configuredSlides.length > 0) {
      return configuredSlides.map((s, idx) => {
        const img =
          (isMobile ? imgUrl(s.image_mobile) : imgUrl(s.image_desktop)) ||
          imgUrl(s.image_desktop) ||
          imgUrl(s.image_mobile) ||
          DEFAULT_HERO_SLIDES[idx % DEFAULT_HERO_SLIDES.length].image;
        const fallback = DEFAULT_HERO_SLIDES[idx % DEFAULT_HERO_SLIDES.length];
        return {
          id: `custom-slide-${idx}`,
          badge: idx === 0 ? baseBadge : fallback.badge,
          headline: s.title?.trim() || (idx === 0 ? baseHeadline : fallback.headline),
          description:
            s.subtitle?.trim() || (idx === 0 ? baseDesc : fallback.description),
          scriptTop: fallback.scriptTop,
          scriptBottom: fallback.scriptBottom,
          ctaText: s.button_text?.trim() || (idx === 0 ? baseCta : fallback.ctaText),
          ctaLink: s.button_link?.trim() || fallback.ctaLink,
          image: img,
          isCutout: false,
        };
      });
    }

    // 2. Uploaded image list in Admin Panel (`home_hero.slider_images`)
    const desktopImgs = settings?.home_hero?.slider_images ?? [];
    const mobileImgs = settings?.home_hero?.slider_images_mobile ?? [];
    const chosenAssets =
      isMobile && mobileImgs.length > 0 ? mobileImgs : desktopImgs;
    if (chosenAssets.length > 0) {
      return chosenAssets.map((asset, idx) => {
        const fallback = DEFAULT_HERO_SLIDES[idx % DEFAULT_HERO_SLIDES.length];
        return {
          ...fallback,
          id: `uploaded-slide-${idx}`,
          badge: idx === 0 ? baseBadge : fallback.badge,
          headline: idx === 0 ? baseHeadline : fallback.headline,
          description: idx === 0 ? baseDesc : fallback.description,
          ctaText: idx === 0 ? baseCta : fallback.ctaText,
          image: imgUrl(asset) || fallback.image,
          isCutout: false,
        };
      });
    }

    // 3. Built-in default slides (keeping slide 1 text synced with Admin headline/description)
    return DEFAULT_HERO_SLIDES.map((s, idx) =>
      idx === 0
        ? {
            ...s,
            badge: baseBadge,
            headline: baseHeadline,
            description: baseDesc,
            ctaText: baseCta,
          }
        : s
    );
  }, [settings, isMobile]);

  const safeIndex = current % slides.length;
  const active = slides[safeIndex];

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(goNext, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, goNext, slides.length]);

  const words = active.headline.trim().split(/\s+/);
  const splitIdx = Math.max(1, words.length - 2);
  const leadWords = words.slice(0, splitIdx).join(" ");
  const accentWords = words.slice(splitIdx).join(" ");

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#f3f8ff] via-[#e7f1fe] to-[#d5e7fc]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Animated Organic SVG Background Shapes */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 620"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <linearGradient id="heroBlueBlobGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#72b6f6" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#1668b8" stopOpacity="0.34" />
          </linearGradient>
        </defs>
        <motion.circle
          cx="110"
          cy="80"
          r="190"
          fill="#c7e0fc"
          fillOpacity="0.55"
          animate={{ scale: [1, 1.07, 1], x: [0, 12, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M780 620 C760 460, 845 310, 1020 265 C1190 222, 1340 140, 1440 60 L1440 620 Z"
          fill="url(#heroBlueBlobGrad)"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M950 620 C990 480, 1140 390, 1320 400 C1380 404, 1420 385, 1440 365 L1440 620 Z"
          fill="#2d83d6"
          fillOpacity="0.32"
          animate={{ x: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M1210 560 C1230 485, 1315 445, 1390 470 C1435 485, 1465 545, 1440 620 L1190 620 Z"
          fill="#0b4a8b"
          fillOpacity="0.30"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      <div className="container-x relative z-10 pt-10 lg:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Animated Slide Text */}
          <div className="lg:col-span-6 pb-8 lg:pb-14">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05, duration: 0.35 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#c3dcf8] bg-[#e2effe] px-4 py-1.5 text-xs font-semibold text-[#0b4a8b]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0b4a8b] animate-pulse" />
                  {active.badge}
                </motion.span>

                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.45 }}
                  className="mt-5 font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.12] tracking-tight text-[#0f2238]"
                >
                  {leadWords}{" "}
                  <span className="text-[#0b4a8b]">{accentWords}</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.45 }}
                  className="mt-4 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#4f647d]"
                >
                  {active.description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28, duration: 0.4 }}
                  className="mt-7 flex flex-wrap items-center gap-3.5"
                >
                  <Link
                    to={active.ctaLink || "/booking"}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0b4a8b] hover:bg-[#08376b] px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(11,74,139,0.55)] transition-all hover:-translate-y-0.5"
                  >
                    <span>{active.ctaText}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  {firstVideo ? (
                    <button
                      type="button"
                      onClick={() => setActiveVideo(firstVideo)}
                      className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[#cddff4] bg-white hover:bg-[#f2f7fd] px-5 text-sm font-semibold text-[#0f2238] shadow-sm transition-all hover:-translate-y-0.5"
                    >
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e7f1fc] text-[#0b4a8b]">
                        <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                      </span>
                      <span>Watch Our Video</span>
                    </button>
                  ) : (
                    <Link
                      to="/services"
                      className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[#cddff4] bg-white hover:bg-[#f2f7fd] px-5 text-sm font-semibold text-[#0f2238] shadow-sm transition-all hover:-translate-y-0.5"
                    >
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e7f1fc] text-[#0b4a8b]">
                        <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                      </span>
                      <span>Explore Services</span>
                    </Link>
                  )}
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Controls & Animated Progress Pills */}
            {slides.length > 1 && (
              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous hero slide"
                  className="grid h-8 w-8 place-items-center rounded-full border border-[#c8ddf5] bg-white/85 text-[#0f2238] hover:bg-[#0b4a8b] hover:text-white hover:border-[#0b4a8b] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-1.5">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setCurrent(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === safeIndex
                          ? "w-7 bg-[#0b4a8b]"
                          : "w-2 bg-[#b5d0ef] hover:bg-[#7fb1e8]"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next hero slide"
                  className="grid h-8 w-8 place-items-center rounded-full border border-[#c8ddf5] bg-white/85 text-[#0f2238] hover:bg-[#0b4a8b] hover:text-white hover:border-[#0b4a8b] transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Right Animated Nurse Visual + Organic SVG Shapes + Handwritten Script */}
          <div className="lg:col-span-6 relative flex items-end justify-center lg:justify-end min-h-[340px] sm:min-h-[410px] lg:min-h-[465px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`script-${active.id}`}
                initial={{ opacity: 0, y: -10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.45 }}
                className="hidden sm:flex flex-col items-start absolute top-2 right-0 lg:right-2 z-20 pointer-events-none select-none"
              >
                <svg
                  width="92"
                  height="32"
                  viewBox="0 0 92 32"
                  fill="none"
                  className="text-[#0c3562] -mb-1 ml-2"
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
                  className="text-[23px] leading-[1.08] font-bold text-[#0c3562] -rotate-3"
                  style={{ fontFamily: "var(--font-script, cursive)" }}
                >
                  {active.scriptTop}
                  <br />
                  {active.scriptBottom}
                </div>
                <svg
                  width="108"
                  height="14"
                  viewBox="0 0 108 14"
                  fill="none"
                  className="text-[#0b4a8b] mt-1"
                >
                  <motion.path
                    d="M2 8 C34 2, 72 2, 105 9"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                  />
                </svg>
              </motion.div>
            </AnimatePresence>

            {/* Animated Organic Soft Blue Blob Behind Visual */}
            <motion.div
              aria-hidden
              animate={{
                borderRadius: [
                  "46% 54% 38% 62% / 52% 44% 56% 48%",
                  "54% 46% 48% 52% / 44% 56% 44% 56%",
                  "46% 54% 38% 62% / 52% 44% 56% 48%",
                ],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-2 left-1/2 -translate-x-1/2 lg:left-auto lg:right-8 lg:translate-x-0 h-[84%] w-[86%] max-w-[420px] bg-gradient-to-b from-white/65 to-[#5ea7f0]/32 blur-[1px]"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${active.id}`}
                initial={{ opacity: 0, scale: 0.94, x: 24 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.96, x: -20 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex items-end justify-center w-full"
              >
                {active.isCutout ? (
                  <img
                    src={active.image}
                    alt={active.headline}
                    className="max-h-[380px] sm:max-h-[430px] lg:max-h-[465px] w-auto object-contain object-bottom drop-shadow-[0_22px_34px_rgba(11,74,139,0.2)]"
                  />
                ) : (
                  <div className="mb-5 w-[310px] sm:w-[370px] lg:w-[410px] aspect-[5/4] overflow-hidden rounded-[44%_56%_48%_52%/48%_44%_56%_52%] border-4 border-white/85 shadow-[0_24px_48px_-16px_rgba(11,74,139,0.32)] bg-[#e7f1fc]">
                    <img
                      src={active.image}
                      alt={active.headline}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Trust Strip */}
      <div className="relative z-10 border-t border-[#cde1f6] bg-gradient-to-r from-[#e3effd]/90 via-[#d2e6fc]/90 to-[#bedbfb]/90 backdrop-blur-sm">
        <div className="container-x py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 text-[#0f2238]"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/90 text-[#0b4a8b] shadow-xs">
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
