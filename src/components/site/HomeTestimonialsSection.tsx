import { useCallback, useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useEmblaCarousel from "embla-carousel-react";
import { Calendar, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonialsQ } from "@/lib/api/queries";
import { imgUrl } from "@/lib/utils";
import type { Testimonial } from "@/lib/api/types";

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Rajeshwar Roy",
    role: "Patient Family · Kolkata",
    rating: 5,
    content:
      "The nursing staff is compassionate, punctual, and deeply trained. Srikrishna Seva Niketan arranged an ICU nurse within two hours after discharge. Highly recommended!",
    service: "ICU Home Care",
  },
  {
    id: "2",
    name: "Anjali Mukherjee",
    role: "Post-Surgery Patient · Salt Lake",
    rating: 5,
    content:
      "Excellent home physiotherapy and wound dressing care. The booking process was smooth, pricing was transparent, and our caregiver treated my mother like family.",
    service: "Physiotherapy & Nursing",
  },
];

export function HomeTestimonialsSection() {
  const { data } = useQuery(testimonialsQ({ limit: 50 }));
  const raw = data?.items ?? [];
  const items = raw.length > 0 ? raw : DEFAULT_TESTIMONIALS;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: items.length > 2,
    slidesToScroll: 1,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const sync = () => {
      setSnapCount(emblaApi.scrollSnapList().length);
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    sync();
    emblaApi.on("select", sync);
    emblaApi.on("reInit", sync);
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0b4a8b]">
            Testimonials
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-[34px] font-extrabold text-[#0f2238]">
            What Our Patients{" "}
            <span className="text-[#0b4a8b]">Say About Us</span>
          </h2>
          <p className="mt-2.5 text-sm text-[#576b82]">
            Real stories from real families. Discover how our verified nurses
            help loved ones recover comfortably at home.
          </p>
        </div>

        {/* Embla Carousel showing all live testimonials 2-up on desktop */}
        <div className="relative mt-10">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-6">
              {items.map((t) => {
                const avatar = imgUrl(t.avatar || t.image);
                const rating = t.rating || 5;
                const quoteText =
                  t.content ||
                  t.message ||
                  "Compassionate, timely, and truly hospital-grade home care.";

                return (
                  <div
                    key={t.id}
                    className="min-w-0 flex-[0_0_100%] md:flex-[0_0_50%] pl-6"
                  >
                    <div className="relative flex h-full flex-col justify-between rounded-3xl border border-[#dce8f6] bg-white p-6 sm:p-7 shadow-[0_12px_32px_-16px_rgba(11,74,139,0.16)]">
                      <svg
                        className="absolute right-6 top-6 h-8 w-8 text-[#d5e7fc]"
                        viewBox="0 0 36 28"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path d="M14.5 0C6.5 3.6 2 10 2 18.2 2 23.8 5.6 27.6 10.4 27.6c4.2 0 7.2-3 7.2-7 0-3.8-2.6-6.6-6.2-6.8.6-4.2 2.9-7.4 6.7-9.6L14.5 0zm18 0C24.5 3.6 20 10 20 18.2c0 5.6 3.6 9.4 8.4 9.4 4.2 0 7.2-3 7.2-7 0-3.8-2.6-6.6-6.2-6.8.6-4.2 2.9-7.4 6.7-9.6L32.5 0z" />
                      </svg>

                      <div>
                        <div className="flex items-center gap-3.5 pr-10">
                          {avatar ? (
                            <img
                              src={avatar}
                              alt={t.name}
                              className="h-12 w-12 rounded-full object-cover border border-[#dce8f6]"
                            />
                          ) : (
                            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e7f1fc] text-sm font-bold text-[#0b4a8b]">
                              {getInitials(t.name)}
                            </div>
                          )}
                          <div>
                            <h3 className="text-sm font-bold text-[#0f2238]">
                              {t.name}
                            </h3>
                            <p className="text-xs text-[#576b82]">
                              {t.role || t.designation || "Verified Family"}
                            </p>
                            <div className="mt-1 flex items-center gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-3.5 w-3.5 ${
                                    i < Math.round(rating)
                                      ? "fill-amber-400 text-amber-400"
                                      : "fill-gray-200 text-gray-200"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        <p className="mt-5 text-sm leading-relaxed text-[#3c526a]">
                          &ldquo;{quoteText}&rdquo;
                        </p>
                      </div>

                      <div className="mt-5 flex items-center gap-2 text-xs text-[#617790]">
                        <Calendar className="h-3.5 w-3.5 text-[#0b4a8b]" />
                        <span>{t.service || "Verified Home Healthcare Review"}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {items.length > 2 && (
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous testimonials"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#cfe1f6] bg-white text-[#0f2238] hover:bg-[#0b4a8b] hover:text-white hover:border-[#0b4a8b] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: snapCount }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => emblaApi?.scrollTo(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === selectedIndex
                        ? "w-6 bg-[#0b4a8b]"
                        : "w-2 bg-[#c8ddf5]"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next testimonials"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#cfe1f6] bg-white text-[#0f2238] hover:bg-[#0b4a8b] hover:text-white hover:border-[#0b4a8b] transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
