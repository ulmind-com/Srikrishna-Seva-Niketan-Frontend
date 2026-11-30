import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  Activity,
  ArrowRight,
  Baby,
  HeartHandshake,
  Package,
  ShieldPlus,
  Stethoscope,
  TestTube2,
} from "lucide-react";
import { categoriesQ } from "@/lib/api/queries";
import { imgUrl } from "@/lib/utils";

const FALLBACK_CATEGORIES = [
  {
    id: "cat-1",
    name: "Home Nursing Care",
    to: "/nursing-care",
    image: "/assets/categories/nursing.jpg",
    icon: Stethoscope,
  },
  {
    id: "cat-2",
    name: "ICU Setup at Home",
    to: "/icu-setup",
    image: "/assets/categories/icu-setup.webp",
    icon: Activity,
  },
  {
    id: "cat-3",
    name: "Elderly Care",
    to: "/elderly-care",
    image: "/assets/categories/elder.webp",
    icon: HeartHandshake,
  },
  {
    id: "cat-4",
    name: "Mother & Baby Care",
    to: "/mother-baby-care",
    image: "/assets/categories/mother-baby.webp",
    icon: Baby,
  },
  {
    id: "cat-5",
    name: "Physiotherapy",
    to: "/physiotherapy",
    image: "/assets/categories/physio-v2.webp",
    icon: ShieldPlus,
  },
  {
    id: "cat-6",
    name: "Medical Equipment",
    to: "/medical-equipment",
    image: "/assets/categories/equipment-v2.webp",
    icon: Package,
  },
  {
    id: "cat-7",
    name: "Infection Control",
    to: "/infection-control-nurse",
    image: "/assets/categories/infection-control.webp",
    icon: ShieldPlus,
  },
  {
    id: "cat-8",
    name: "Home Sample Test",
    to: "/sample-collection",
    image: "/assets/categories/home-sample.webp",
    icon: TestTube2,
  },
];

function resolveCategoryRoute(name: string, slug?: string | null): string {
  const s = `${name} ${slug || ""}`.toLowerCase();
  if (s.includes("icu")) return "/icu-setup";
  if (s.includes("elder")) return "/elderly-care";
  if (s.includes("mother") || s.includes("baby")) return "/mother-baby-care";
  if (s.includes("physio")) return "/physiotherapy";
  if (s.includes("equip")) return "/medical-equipment";
  if (s.includes("infection")) return "/infection-control-nurse";
  if (s.includes("sample") || s.includes("lab")) return "/sample-collection";
  if (s.includes("nursing")) return "/nursing-care";
  return slug ? `/services/${slug}` : "/services";
}

export function CategoryStripSection() {
  const { data } = useQuery(categoriesQ({ limit: 24 }));
  const cats = data?.items ?? [];

  const cards =
    cats.length > 0
      ? cats.map((c, idx) => ({
          id: c.id,
          name: c.name,
          to: resolveCategoryRoute(c.name, c.slug),
          image:
            imgUrl(c.image) ||
            FALLBACK_CATEGORIES[idx % FALLBACK_CATEGORIES.length].image,
          icon: FALLBACK_CATEGORIES[idx % FALLBACK_CATEGORIES.length].icon,
        }))
      : FALLBACK_CATEGORIES;

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      dragFree: true,
      align: "start",
    },
    [
      AutoScroll({
        playOnInit: true,
        speed: 0.9,
        direction: "forward",
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  // Repeat list so continuous marquee stays seamless even with few categories
  const loopCards = [...cards, ...cards, ...cards];

  return (
    <section className="bg-[#f4f8fe] border-b border-[#e0ebf7] py-6 overflow-hidden">
      <div className="container-x mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#0b4a8b]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b4a8b]">
            Explore Our Categories
          </span>
        </div>
        <Link
          to="/services"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0b4a8b] hover:underline"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
        <div className="flex">
          {loopCards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.id}-${idx}`}
                className="min-w-0 flex-[0_0_auto] pl-3.5"
              >
                <Link
                  to={item.to}
                  className="group flex items-center gap-3 rounded-2xl border border-[#dce8f6] bg-white px-3.5 py-2.5 w-[210px] sm:w-[225px] shadow-[0_6px_18px_-12px_rgba(11,74,139,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8bbaf0] hover:shadow-md"
                >
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-[#eaf2fc] border border-[#dce8f6]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <span className="grid h-full w-full place-items-center text-[#0b4a8b]">
                        <Icon className="h-5 w-5" />
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-bold text-[#0f2238] group-hover:text-[#0b4a8b] transition-colors">
                      {item.name}
                    </div>
                    <div className="text-[11px] font-medium text-[#576b82] flex items-center gap-1 mt-0.5">
                      <span>Book care</span>
                      <ArrowRight className="h-3 w-3 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
