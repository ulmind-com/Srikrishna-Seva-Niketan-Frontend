import { useCallback, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { staffQ } from "@/lib/api/queries";
import { imgUrl } from "@/lib/utils";
import type { StaffMember } from "@/lib/api/types";

const DEFAULT_NURSES: StaffMember[] = [
  {
    id: "nurse-1",
    name: "Ananya Chatterjee",
    category: "Critical Care Nurse",
    service_label: "ICU & Critical Care Nurse",
    rating: 5.0,
    experience: "10+ Years Experience",
    bio: "Certified critical care nurse experienced in post-ICU transition, ventilator support, tracheostomy care, and IV medication management at home.",
    order: 1,
    is_featured: true,
    is_active: true,
    photo: { url: "/assets/redesign/nurse-1.jpg" },
    price_7_days: 8400,
    price_15_days: 17500,
    price_30_days: 34000,
  },
  {
    id: "nurse-2",
    name: "Arjun Mukherjee",
    category: "Post-Op & ICU Nurse",
    service_label: "Post-Surgical Care Specialist",
    rating: 4.9,
    experience: "8+ Years Experience",
    bio: "Skilled male nurse specializing in post-operative wound dressing, catheterization, Ryles tube feeding, and continuous vitals monitoring.",
    order: 2,
    is_featured: true,
    is_active: true,
    photo: { url: "/assets/redesign/nurse-2.jpg" },
    price_7_days: 8000,
    price_15_days: 16800,
    price_30_days: 32500,
  },
  {
    id: "nurse-3",
    name: "Priya Sen",
    category: "Mother & Baby Nurse",
    service_label: "Postnatal & Neonatal Care",
    rating: 5.0,
    experience: "9+ Years Experience",
    bio: "Compassionate pediatric and maternity nurse supporting mothers and newborns with recovery care, feeding guidance, and hygiene.",
    order: 3,
    is_featured: true,
    is_active: true,
    photo: { url: "/assets/redesign/nurse-3.jpg" },
    price_7_days: 7700,
    price_15_days: 16000,
    price_30_days: 31000,
  },
  {
    id: "nurse-4",
    name: "Sunita Banerjee",
    category: "Elderly Care Nurse",
    service_label: "Geriatric & Palliative Nurse",
    rating: 4.9,
    experience: "11+ Years Experience",
    bio: "Dedicated geriatric nursing specialist focused on senior mobility assistance, chronic diabetes/BP management, and compassionate daily support.",
    order: 4,
    is_featured: true,
    is_active: true,
    photo: { url: "/assets/redesign/nurse-4.jpg" },
    price_7_days: 7200,
    price_15_days: 15000,
    price_30_days: 29000,
  },
];

export function ExpertNursesSection() {
  const { data } = useQuery(staffQ({ limit: 12 }));
  const [selectedNurse, setSelectedNurse] = useState<StaffMember | null>(null);

  const items =
    data?.items && data.items.length > 0 ? data.items : DEFAULT_NURSES;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: items.length > 4,
    slidesToScroll: 1,
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      id="nurses"
      className="relative overflow-hidden bg-[#effaf5] py-16 lg:py-20"
    >
      {/* Subtle Organic Corner SVG Shapes matching screenshot */}
      <svg
        className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 text-[#d6f2e4]"
        viewBox="0 0 240 240"
        fill="currentColor"
        aria-hidden
      >
        <path d="M50,15 C120,-10 210,35 220,115 C230,195 150,235 80,215 C10,195 -10,115 15,55 Z" />
      </svg>
      <svg
        className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 text-[#d6f2e4]"
        viewBox="0 0 240 240"
        fill="currentColor"
        aria-hidden
      >
        <path d="M180,20 C235,60 230,165 165,205 C100,245 15,205 15,125 C15,45 95,-10 180,20 Z" />
      </svg>

      <div className="container-x relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          {/* Left Header + Controls */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-3xl sm:text-[34px] font-extrabold leading-[1.15] text-[#10241d]">
              Meet Our
              <br />
              <span className="text-[#067a58]">Expert Nurses</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#526861]">
              Our team of verified and compassionate nurses &amp; caregivers is
              here to provide hospital-grade home care, every step of the way.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous nurses"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#d6ebe0] bg-white text-[#10241d] shadow-xs hover:bg-[#067a58] hover:text-white hover:border-[#067a58] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next nurses"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#d6ebe0] bg-white text-[#10241d] shadow-xs hover:bg-[#067a58] hover:text-white hover:border-[#067a58] transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Carousel of Nurse Cards */}
          <div className="lg:col-span-9 min-w-0">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex -ml-4">
                {items.map((nurse, idx) => {
                  const photo =
                    imgUrl(nurse.photo) ||
                    DEFAULT_NURSES[idx % DEFAULT_NURSES.length].photo?.url ||
                    "/assets/redesign/nurse-1.jpg";

                  return (
                    <div
                      key={nurse.id}
                      className="min-w-0 flex-[0_0_82%] sm:flex-[0_0_46%] md:flex-[0_0_32%] xl:flex-[0_0_25%] pl-4"
                    >
                      <div className="group flex h-full flex-col rounded-2xl border border-[#e0efe8] bg-white p-3.5 shadow-[0_10px_28px_-14px_rgba(6,122,88,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                        {/* Square Portrait */}
                        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#f1f6f4]">
                          <img
                            src={photo}
                            alt={nurse.name}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        {/* Nurse Details */}
                        <div className="mt-3.5 flex flex-1 flex-col items-center text-center">
                          <h3 className="text-[15px] font-bold text-[#10241d] leading-snug">
                            {nurse.name}
                          </h3>
                          <p className="mt-0.5 text-xs font-semibold text-[#067a58]">
                            {nurse.service_label || nurse.category || "Registered Nurse"}
                          </p>

                          <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-[#5f746d]">
                            <Clock className="h-3.5 w-3.5 text-[#067a58]" />
                            <span>
                              {nurse.experience || "Certified Care Team"}
                            </span>
                            {nurse.rating ? (
                              <>
                                <span>·</span>
                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                <span className="font-semibold text-[#10241d]">
                                  {nurse.rating}
                                </span>
                              </>
                            ) : null}
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedNurse(nurse)}
                            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#d6ebe0] bg-[#f7fcfa] hover:bg-[#067a58] hover:text-white hover:border-[#067a58] py-2 px-3 text-xs font-semibold text-[#067a58] transition-colors"
                          >
                            <span>View Profile</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Nurse Profile Modal */}
      {selectedNurse && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/55 backdrop-blur-xs p-4"
          onClick={() => setSelectedNurse(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-[#e0efe8]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedNurse(null)}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-[#f2fbf7] text-[#354c45] hover:bg-[#e0f2e8]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-4">
              <img
                src={
                  imgUrl(selectedNurse.photo) || "/assets/redesign/nurse-1.jpg"
                }
                alt={selectedNurse.name}
                className="h-20 w-20 rounded-2xl object-cover object-top border border-[#e0efe8]"
              />
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#e7f8f0] px-2.5 py-0.5 text-[11px] font-semibold text-[#067a58]">
                  <ShieldCheck className="h-3 w-3" /> Verified Caregiver
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#10241d]">
                  {selectedNurse.name}
                </h3>
                <p className="text-xs font-medium text-[#067a58]">
                  {selectedNurse.service_label || selectedNurse.category}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm text-[#526861] leading-relaxed">
              {selectedNurse.bio ||
                "Background-verified, clinically trained nurse dedicated to providing attentive, round-the-clock care at home."}
            </p>

            {(selectedNurse.price_7_days ||
              selectedNurse.price_15_days ||
              selectedNurse.price_30_days) && (
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-[#f3fbf7] p-3 text-center">
                {selectedNurse.price_7_days && (
                  <div>
                    <div className="text-[11px] text-[#5f746d]">7 Days</div>
                    <div className="font-bold text-sm text-[#10241d]">
                      &#8377;{selectedNurse.price_7_days.toLocaleString("en-IN")}
                    </div>
                  </div>
                )}
                {selectedNurse.price_15_days && (
                  <div>
                    <div className="text-[11px] text-[#5f746d]">15 Days</div>
                    <div className="font-bold text-sm text-[#10241d]">
                      &#8377;{selectedNurse.price_15_days.toLocaleString("en-IN")}
                    </div>
                  </div>
                )}
                {selectedNurse.price_30_days && (
                  <div>
                    <div className="text-[11px] text-[#5f746d]">30 Days</div>
                    <div className="font-bold text-sm text-[#067a58]">
                      &#8377;{selectedNurse.price_30_days.toLocaleString("en-IN")}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="mt-5 flex gap-2.5">
              <Link
                to="/booking"
                className="flex-1 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#067a58] hover:bg-[#056046] text-sm font-semibold text-white transition-colors"
              >
                <span>Book Care Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
