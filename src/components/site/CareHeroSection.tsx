import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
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
    badge: "Verified Female & Male Nurses",
    headline: "Skilled Nursing Support at Your Doorstep",
    description:
      "Experienced registered nurses for injections, wound care, post-surgical monitoring, catheter care, and round-the-clock recovery assistance.",
    scriptTop: "Trusted Hands",
    scriptBottom: "Every Step",
    ctaText: "Book Nursing Care",
    ctaLink: "/nursing-care",
    image: "/assets/redesign/slide-nurse-3-cutout.png",
    isCutout: true,
  },
  {
    id: "slide-4",
    badge: "Compassionate Senior Support",
    headline: "Dedicated Elderly Care for Complete Peace",
    description:
      "Warm, background-checked nurses & caregivers helping seniors with daily vitals, medication schedules, mobility, and respectful companionship.",
    scriptTop: "Gentle Care",
    scriptBottom: "Always There",
    ctaText: "Book Elderly Care",
    ctaLink: "/elderly-care",
    image: "/assets/redesign/slide-nurse-4-cutout.png",
    isCutout: true,
  },
];

// Distinct organic SVG path & blob geometries per slide — smoothly morph on slide transition
const SHAPE_VARIANTS = [
  {
    wave1:
      "M780 620 C760 460, 845 310, 1020 265 C1190 222, 1340 140, 1440 60 L1440 620 Z",
    wave2:
      "M950 620 C990 480, 1140 390, 1320 400 C1380 404, 1420 385, 1440 365 L1440 620 Z",
    blob:
      "M1210 560 C1230 485, 1315 445, 1390 470 C1435 485, 1465 545, 1440 620 L1190 620 Z",
    topCx: 110,
    topCy: 80,
    topR: 190,
    orbCx: 830,
    orbCy: 140,
    orbR: 48,
    backdropRadius: "46% 54% 38% 62% / 52% 44% 56% 48%",
    backdropRotate: 0,
  },
  {
    wave1:
      "M710 620 C735 420, 910 340, 1070 220 C1210 115, 1340 90, 1440 120 L1440 620 Z",
    wave2:
      "M890 620 C960 510, 1085 435, 1265 445 C1355 450, 1410 410, 1440 330 L1440 620 Z",
    blob:
      "M1140 620 C1165 510, 1275 460, 1365 495 C1425 518, 1455 570, 1440 620 Z",
    topCx: 185,
    topCy: 115,
    topR: 215,
    orbCx: 760,
    orbCy: 220,
    orbR: 62,
    backdropRadius: "58% 42% 52% 48% / 40% 58% 42% 60%",
    backdropRotate: 8,
  },
  {
    wave1:
      "M820 620 C795 485, 865 265, 1060 245 C1240 225, 1355 170, 1440 45 L1440 620 Z",
    wave2:
      "M990 620 C1015 445, 1175 350, 1340 375 C1395 385, 1425 360, 1440 310 L1440 620 Z",
    blob:
      "M1240 620 C1245 505, 1325 430, 1405 460 C1450 478, 1465 550, 1440 620 Z",
    topCx: 95,
    topCy: 150,
    topR: 175,
    orbCx: 895,
    orbCy: 105,
    orbR: 54,
    backdropRadius: "40% 60% 45% 55% / 56% 42% 58% 44%",
    backdropRotate: -6,
  },
  {
    wave1:
      "M745 620 C765 450, 895 290, 1085 280 C1255 270, 1360 190, 1440 90 L1440 620 Z",
    wave2:
      "M915 620 C975 490, 1125 415, 1295 425 C1375 430, 1420 400, 1440 350 L1440 620 Z",
    blob:
      "M1175 620 C1195 495, 1295 450, 1385 480 C1440 500, 1460 560, 1440 620 Z",
    topCx: 145,
    topCy: 65,
    topR: 205,
    orbCx: 805,
    orbCy: 175,
    orbR: 44,
    backdropRadius: "52% 48% 60% 40% / 44% 52% 48% 56%",
    backdropRotate: 5,
  },
];

const SLIDE_INTERVAL_MS = 5500;

export function CareHeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { data: settings } = useQuery(settingsQ());
  const { data: videosData } = useQuery(videosQ({ limit: 4 }));
  const isMobile = useIsMobile();

  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // Scroll-linked subtle parallax on SVG waves & portrait
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const shapeScrollY = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const shapeScrollX = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const nurseScrollY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  const firstVideo = videosData?.items?.[0] ?? null;

  const slides: HeroSlideItem[] = useMemo(() => {
    const baseBadge = settings?.hero_subtitle || DEFAULT_HERO_SLIDES[0].badge;
    const baseHeadline =
      settings?.hero_headline || DEFAULT_HERO_SLIDES[0].headline;
    const baseDesc =
      settings?.hero_description || DEFAULT_HERO_SLIDES[0].description;
    const baseCta =
      settings?.hero_cta_primary_text || DEFAULT_HERO_SLIDES[0].ctaText;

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
          headline:
            s.title?.trim() || (idx === 0 ? baseHeadline : fallback.headline),
          description:
            s.subtitle?.trim() || (idx === 0 ? baseDesc : fallback.description),
          scriptTop: fallback.scriptTop,
          scriptBottom: fallback.scriptBottom,
          ctaText:
            s.button_text?.trim() || (idx === 0 ? baseCta : fallback.ctaText),
          ctaLink: s.button_link?.trim() || fallback.ctaLink,
          image: img,
          isCutout: !imgUrl(s.image_desktop) && !imgUrl(s.image_mobile),
        };
      });
    }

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
  const activeShape = SHAPE_VARIANTS[safeIndex % SHAPE_VARIANTS.length];

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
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
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#f3f8ff] via-[#e7f1fe] to-[#d5e7fc]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Animated + Scroll-Reactive Organic SVG Background Shapes */}
      <motion.svg
        style={{ y: shapeScrollY, x: shapeScrollX }}
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 620"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <linearGradient id="heroBlueBlobGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#72b6f6" stopOpacity="0.50" />
            <stop offset="100%" stopColor="#1668b8" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <motion.circle
          fill="#c7e0fc"
          fillOpacity="0.55"
          animate={{
            cx: activeShape.topCx,
            cy: activeShape.topCy,
            r: activeShape.topR,
          }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.circle
          fill="#93c5fd"
          fillOpacity="0.40"
          animate={{
            cx: activeShape.orbCx,
            cy: activeShape.orbCy,
            r: activeShape.orbR,
          }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.path
          fill="url(#heroBlueBlobGrad)"
          animate={{ d: activeShape.wave1 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.path
          fill="#2d83d6"
          fillOpacity="0.32"
          animate={{ d: activeShape.wave2 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.path
          fill="#0b4a8b"
          fillOpacity="0.30"
          animate={{ d: activeShape.blob }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.svg>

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

            {/* Clean Slide Progress Pills (No Left/Right Arrow Buttons) */}
            {slides.length > 1 && (
              <div className="mt-8 flex items-center gap-2">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCurrent(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === safeIndex
                        ? "w-8 bg-[#0b4a8b]"
                        : "w-2 bg-[#b5d0ef] hover:bg-[#7fb1e8]"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Transparent Nurse Cutouts Over Morphing Organic Blob */}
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

            {/* Morphing Soft Blue Backdrop Shape behind Nurse Cutout */}
            <motion.div
              aria-hidden
              style={{ y: nurseScrollY }}
              animate={{
                borderRadius: activeShape.backdropRadius,
                rotate: activeShape.backdropRotate,
              }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-2 left-1/2 -translate-x-1/2 lg:left-auto lg:right-8 lg:translate-x-0 h-[84%] w-[86%] max-w-[430px] bg-gradient-to-b from-white/70 to-[#5ea7f0]/34 blur-[1px]"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${active.id}`}
                style={{ y: nurseScrollY }}
                initial={{ opacity: 0, scale: 0.93, x: 26 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.96, x: -22 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex items-end justify-center w-full"
              >
                <img
                  src={active.image}
                  alt={active.headline}
                  loading="eager"
                  fetchPriority="high"
                  className="max-h-[380px] sm:max-h-[430px] lg:max-h-[465px] w-auto object-contain object-bottom drop-shadow-[0_22px_34px_rgba(11,74,139,0.2)]"
                />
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
