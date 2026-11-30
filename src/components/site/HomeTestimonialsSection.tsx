import { useQuery } from "@tanstack/react-query";
import { Calendar, Star } from "lucide-react";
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
  const { data } = useQuery(testimonialsQ({ limit: 6 }));
  const raw = data?.items ?? [];
  const items = raw.length > 0 ? raw.slice(0, 4) : DEFAULT_TESTIMONIALS;

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-[#067a58]">
            Testimonials
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-[34px] font-extrabold text-[#10241d]">
            What Our Patients{" "}
            <span className="text-[#067a58]">Say About Us</span>
          </h2>
          <p className="mt-2.5 text-sm text-[#5f746d]">
            Real stories from real families. Discover how our verified nurses
            help loved ones recover comfortably at home.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.slice(0, 2).map((t) => {
            const avatar = imgUrl(t.avatar || t.image);
            const rating = t.rating || 5;
            const quoteText =
              t.content ||
              t.message ||
              "Compassionate, timely, and truly hospital-grade home care.";

            return (
              <div
                key={t.id}
                className="relative flex flex-col justify-between rounded-3xl border border-[#e2f0e8] bg-white p-6 sm:p-7 shadow-[0_12px_32px_-16px_rgba(6,122,88,0.14)]"
              >
                {/* Quote Mark Doodle Top-Right */}
                <svg
                  className="absolute right-6 top-6 h-8 w-8 text-[#d3efe2]"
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
                        className="h-12 w-12 rounded-full object-cover border border-[#dff0e7]"
                      />
                    ) : (
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e7f8f0] text-sm font-bold text-[#067a58]">
                        {getInitials(t.name)}
                      </div>
                    )}
                    <div>
                      <h3 className="text-sm font-bold text-[#10241d]">
                        {t.name}
                      </h3>
                      <p className="text-xs text-[#647d75]">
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

                  <p className="mt-5 text-sm leading-relaxed text-[#415750]">
                    &ldquo;{quoteText}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-[#6e857d]">
                  <Calendar className="h-3.5 w-3.5 text-[#067a58]" />
                  <span>{t.service || "Verified Home Healthcare Review"}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
