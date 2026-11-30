import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, HeartPulse, ShieldCheck, Star, Users } from "lucide-react";
import { settingsQ } from "@/lib/api/queries";
import { imgUrl } from "@/lib/utils";

const DEFAULT_STATS = [
  { value: "5,000+", label: "Happy Families", icon: Users },
  { value: "50+", label: "Expert Nurses", icon: HeartPulse },
  { value: "98%", label: "Satisfaction Rate", icon: Star },
  { value: "15+", label: "Years of Experience", icon: ShieldCheck },
];

export function AboutClinicSection() {
  const { data: settings } = useQuery(settingsQ());

  const statsSource =
    settings?.hero_stats && settings.hero_stats.length > 0
      ? settings.hero_stats
      : settings?.about_stats && settings.about_stats.length > 0
        ? settings.about_stats
        : null;

  const stats = statsSource
    ? statsSource.slice(0, 4).map((s, idx) => ({
        value: s.value,
        label: s.label,
        icon: DEFAULT_STATS[idx % DEFAULT_STATS.length].icon,
      }))
    : DEFAULT_STATS;

  const customImg =
    imgUrl(settings?.about_hero_image) || imgUrl(settings?.about_welcome_image);

  const rawHeading =
    settings?.home_about_heading?.trim() ||
    settings?.about_story_title?.trim() ||
    "About Our Nursing Care";
  const words = rawHeading.split(/\s+/);
  const splitIdx = Math.max(1, words.length - 2);
  const leadHeading = words.slice(0, splitIdx).join(" ");
  const accentHeading = words.slice(splitIdx).join(" ");

  const description =
    settings?.home_about_description?.trim() ||
    settings?.about_story_text?.trim() ||
    "We are a dedicated home healthcare agency committed to delivering hospital-grade, patient-centered care at home. Our team of vetted nurses and caregivers supports every stage of recovery.";

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Left Image Card (Editable from Admin Panel) */}
          <div className="lg:col-span-4 relative overflow-hidden rounded-3xl border border-[#dce8f6] bg-[#f2f7fd] min-h-[260px] shadow-sm">
            <img
              src={customImg || "/assets/redesign/about-center.jpg"}
              alt="Srikrishna Seva Niketan Care Center"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#072647]/80 via-[#072647]/25 to-transparent p-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#0b4a8b] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#0b4a8b]" />
                <span>24/7 Care Coordination</span>
              </div>
            </div>
          </div>

          {/* Middle Ice-Blue Card (Heading & Description Editable from Admin Panel) */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-[#d9e7f7] bg-[#f1f6fd] p-7 lg:p-8">
            <div>
              <h2 className="font-display text-2xl sm:text-[28px] font-extrabold leading-tight text-[#0f2238]">
                {leadHeading}{" "}
                <span className="text-[#0b4a8b]">{accentHeading}</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4f647d]">
                {description}
              </p>
            </div>

            <div className="mt-6">
              <Link
                to="/about"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0b4a8b] hover:bg-[#08376b] px-5 text-xs font-semibold text-white transition-all hover:-translate-y-0.5"
              >
                <span>Learn More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right 2x2 Metrics Grid (Editable from Admin Panel hero_stats) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col justify-between rounded-3xl border border-[#dce8f6] bg-white p-5 shadow-[0_8px_24px_-14px_rgba(11,74,139,0.16)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e7f1fc] text-[#0b4a8b]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="mt-4">
                    <div className="font-display text-2xl sm:text-[26px] font-extrabold text-[#0f2238] leading-none">
                      {stat.value}
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-[#576b82]">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
