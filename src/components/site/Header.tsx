import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { settingsQ } from "@/lib/api/queries";
import { CalendarDays, Menu, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/medical-equipment", label: "Equipment" },
  { to: "/about", label: "About Us" },
  { to: "/blogs", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { data: settings } = useQuery(settingsQ());

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const rawName = settings?.website_name;
  const brandName =
    !rawName || rawName.toLowerCase().includes("nupun")
      ? "Srikrishna Seva Niketan"
      : rawName;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#e2f0e9] shadow-[0_6px_24px_-12px_rgba(6,122,88,0.16)]"
          : "bg-white/90 backdrop-blur-md border-b border-[#e8f4ee]"
      )}
    >
      <div className="container-x">
        <div className="flex h-[70px] items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <img
              src="/logo.png"
              alt={brandName}
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-display text-[15px] sm:text-[17px] font-bold tracking-tight text-[#066d4f]">
                {brandName}
              </span>
              <span className="text-[11px] font-medium text-[#647d75] hidden sm:block">
                Home Healthcare &amp; Nursing
              </span>
            </div>
          </Link>

          {/* Center Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{
                  className:
                    "text-[#067a58] font-semibold relative after:content-[''] after:absolute after:-bottom-1 after:inset-x-0 after:h-[2px] after:rounded-full after:bg-[#067a58]",
                }}
                inactiveProps={{
                  className: "text-[#354c45] hover:text-[#067a58] font-medium",
                }}
                className="text-[14px] transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/services"
              aria-label="Browse services"
              className="hidden sm:grid h-9 w-9 place-items-center rounded-full border border-[#dfeee6] bg-[#f4fbf8] text-[#28453c] hover:bg-[#e5f6ee] hover:text-[#067a58] transition-colors"
            >
              <Search className="h-4 w-4" />
            </Link>

            <Link
              to="/booking"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#067a58] hover:bg-[#056046] px-4 sm:px-5 text-xs sm:text-[13.5px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(6,122,88,0.5)] transition-all hover:-translate-y-0.5"
            >
              <span>Book Appointment</span>
              <CalendarDays className="h-4 w-4 shrink-0 hidden sm:inline" />
            </Link>

            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full border border-[#e1efe8] text-[#10241d] hover:bg-[#effaf5] lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden border-t border-[#e5f1eb] bg-white overflow-hidden"
          >
            <div className="container-x py-3 grid gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "bg-[#e7f8f0] text-[#067a58] font-semibold" }}
                  className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#2c433c] hover:bg-[#f2fbf7]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/careers"
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#2c433c] hover:bg-[#f2fbf7]"
              >
                Careers
              </Link>
              <Link
                to="/faq"
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#2c433c] hover:bg-[#f2fbf7]"
              >
                FAQs
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
