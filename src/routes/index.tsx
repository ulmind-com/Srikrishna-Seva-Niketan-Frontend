import { createFileRoute } from "@tanstack/react-router";
import { CareHeroSection } from "@/components/site/CareHeroSection";
import { CategoryStripSection } from "@/components/site/CategoryStripSection";
import { AboutClinicSection } from "@/components/site/AboutClinicSection";
import { ExpertNursesSection } from "@/components/site/ExpertNursesSection";
import { HomeServicesShowcase } from "@/components/site/HomeServicesShowcase";
import { BestCareBannerSection } from "@/components/site/BestCareBannerSection";
import { HomeTestimonialsSection } from "@/components/site/HomeTestimonialsSection";
import { HomeLocationSection } from "@/components/site/HomeLocationSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Srikrishna Seva Niketan — Trusted Nursing Care at Home" },
      {
        name: "description",
        content:
          "Verified nurses, ICU setups, elderly care, physiotherapy and medical equipment — delivered to your home in hours.",
      },
      {
        property: "og:title",
        content: "Srikrishna Seva Niketan — Trusted Nursing Care at Home",
      },
      {
        property: "og:description",
        content:
          "Verified nurses, ICU setups, elderly care and medical equipment — delivered home.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      {
        rel: "preload",
        as: "image",
        href: "/assets/redesign/hero-nurse-cutout.png",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <CareHeroSection />
      <CategoryStripSection />
      <AboutClinicSection />
      <ExpertNursesSection />
      <HomeServicesShowcase />
      <BestCareBannerSection />
      <HomeTestimonialsSection />
      <HomeLocationSection />
    </>
  );
}
