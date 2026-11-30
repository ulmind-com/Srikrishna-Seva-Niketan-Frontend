import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  blogsQ,
  categoriesQ,
  equipmentQ,
  servicesQ,
  settingsQ,
  staffQ,
} from "@/lib/api/queries";
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Menu,
  Package,
  Search,
  Stethoscope,
  UserCheck,
  X,
} from "lucide-react";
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
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { data: settings } = useQuery(settingsQ());

  const { data: catData } = useQuery({ ...categoriesQ({ limit: 24 }), enabled: searchOpen });
  const { data: svcData } = useQuery({ ...servicesQ({ limit: 30 }), enabled: searchOpen });
  const { data: eqData } = useQuery({ ...equipmentQ({ limit: 24 }), enabled: searchOpen });
  const { data: staffData } = useQuery({ ...staffQ({ limit: 30 }), enabled: searchOpen });
  const { data: blogData } = useQuery({ ...blogsQ({ limit: 20 }), enabled: searchOpen });

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const cats = (catData?.items ?? [])
      .filter((c) => !q || `${c.name} ${c.description ?? ""}`.toLowerCase().includes(q))
      .slice(0, 4);
    const svcs = (svcData?.items ?? [])
      .filter((s) => !q || `${s.title} ${s.short_description ?? ""}`.toLowerCase().includes(q))
      .slice(0, 5);
    const eqs = (eqData?.items ?? [])
      .filter((e) => !q || `${e.title} ${e.short_description ?? ""}`.toLowerCase().includes(q))
      .slice(0, 4);
    const staff = (staffData?.items ?? [])
      .filter((m) => !q || `${m.name} ${m.category} ${m.service_label}`.toLowerCase().includes(q))
      .slice(0, 4);
    const blogs = (blogData?.items ?? [])
      .filter((b) => !q || `${b.title} ${b.excerpt ?? ""}`.toLowerCase().includes(q))
      .slice(0, 3);
    return { cats, svcs, eqs, staff, blogs };
  }, [searchTerm, catData, svcData, eqData, staffData, blogData]);

  const rawName = settings?.website_name;
  const brandName =
    !rawName || rawName.toLowerCase().includes("nupun")
      ? "Srikrishna Seva Niketan"
      : rawName;

  const hasResults =
    searchResults.cats.length +
      searchResults.svcs.length +
      searchResults.eqs.length +
      searchResults.staff.length +
      searchResults.blogs.length >
    0;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[#dce8f6] shadow-[0_6px_24px_-12px_rgba(11,74,139,0.18)]"
            : "bg-white/92 backdrop-blur-md border-b border-[#e6eff9]"
        )}
      >
        <div className="container-x">
          <div className="flex h-[70px] items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
              <img
                src="/logo.png"
                alt={brandName}
                className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-[15px] sm:text-[17px] font-bold tracking-tight text-[#0b4a8b]">
                  {brandName}
                </span>
                <span className="text-[11px] font-medium text-[#576b82] hidden sm:block">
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
                      "text-[#0b4a8b] font-semibold relative after:content-[''] after:absolute after:-bottom-1 after:inset-x-0 after:h-[2px] after:rounded-full after:bg-[#0b4a8b]",
                  }}
                  inactiveProps={{
                    className: "text-[#334960] hover:text-[#0b4a8b] font-medium",
                  }}
                  className="text-[14px] transition-colors py-1"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSearchOpen(true);
                }}
                aria-label="Search services, nurses and equipment"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#d6e4f4] bg-[#f1f6fd] text-[#1e3c5c] hover:bg-[#e1edfc] hover:text-[#0b4a8b] transition-colors"
              >
                <Search className="h-4 w-4" />
              </button>

              <Link
                to="/booking"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0b4a8b] hover:bg-[#08376b] px-4 sm:px-5 text-xs sm:text-[13.5px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(11,74,139,0.5)] transition-all hover:-translate-y-0.5"
              >
                <span>Book Appointment</span>
                <CalendarDays className="h-4 w-4 shrink-0 hidden sm:inline" />
              </Link>

              <button
                onClick={() => setOpen((v) => !v)}
                className="grid h-9 w-9 place-items-center rounded-full border border-[#dce8f6] text-[#0f2238] hover:bg-[#f0f6ff] lg:hidden"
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
              className="lg:hidden border-t border-[#e2ecf8] bg-white overflow-hidden"
            >
              <div className="container-x py-3 grid gap-1">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: item.to === "/" }}
                    activeProps={{
                      className: "bg-[#e7f1fc] text-[#0b4a8b] font-semibold",
                    }}
                    className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#2c435c] hover:bg-[#f2f7fd]"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/careers"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#2c435c] hover:bg-[#f2f7fd]"
                >
                  Careers
                </Link>
                <Link
                  to="/faq"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#2c435c] hover:bg-[#f2f7fd]"
                >
                  FAQs
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Interactive Search Dialog */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/55 backdrop-blur-xs pt-20 px-4"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#dce8f6] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#e5eef9] px-5 py-3.5">
              <Search className="h-4 w-4 text-[#0b4a8b] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search nursing services, categories, equipment, nurses..."
                className="flex-1 bg-transparent text-sm text-[#0f2238] placeholder:text-[#7c90a6] outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="grid h-7 w-7 place-items-center rounded-full bg-[#f0f6ff] text-[#455c75] hover:bg-[#dcebff]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[62vh] overflow-y-auto p-4 space-y-4">
              {!hasResults ? (
                <div className="py-10 text-center text-sm text-[#576b82]">
                  No matching results found for &ldquo;{searchTerm}&rdquo;.
                </div>
              ) : (
                <>
                  {searchResults.cats.length > 0 && (
                    <div>
                      <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0b4a8b]">
                        Categories
                      </div>
                      <div className="grid gap-1">
                        {searchResults.cats.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              navigate({ to: c.slug ? `/services/${c.slug}` : "/services" });
                            }}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-[#f0f6ff] transition-colors"
                          >
                            <span className="flex items-center gap-2.5 font-medium text-[#0f2238]">
                              <Stethoscope className="h-4 w-4 text-[#0b4a8b]" />
                              {c.name}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#7c90a6]" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.svcs.length > 0 && (
                    <div>
                      <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0b4a8b]">
                        Services
                      </div>
                      <div className="grid gap-1">
                        {searchResults.svcs.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              navigate({ to: s.slug ? `/services/${s.slug}` : "/services" });
                            }}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-[#f0f6ff] transition-colors"
                          >
                            <span className="font-medium text-[#0f2238]">{s.title}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#7c90a6]" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.staff.length > 0 && (
                    <div>
                      <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0b4a8b]">
                        Nurses &amp; Staff
                      </div>
                      <div className="grid gap-1">
                        {searchResults.staff.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              navigate({ to: "/", hash: "nurses" });
                            }}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-[#f0f6ff] transition-colors"
                          >
                            <span className="flex items-center gap-2.5">
                              <UserCheck className="h-4 w-4 text-[#0b4a8b]" />
                              <span className="font-medium text-[#0f2238]">{m.name}</span>
                              <span className="text-xs text-[#576b82]">
                                · {m.service_label || m.category}
                              </span>
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#7c90a6]" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.eqs.length > 0 && (
                    <div>
                      <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0b4a8b]">
                        Medical Equipment
                      </div>
                      <div className="grid gap-1">
                        {searchResults.eqs.map((eq) => (
                          <button
                            key={eq.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              navigate({
                                to: eq.slug ? `/equipment/${eq.slug}` : "/medical-equipment",
                              });
                            }}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-[#f0f6ff] transition-colors"
                          >
                            <span className="flex items-center gap-2.5 font-medium text-[#0f2238]">
                              <Package className="h-4 w-4 text-[#0b4a8b]" />
                              {eq.title}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#7c90a6]" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.blogs.length > 0 && (
                    <div>
                      <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0b4a8b]">
                        Blogs
                      </div>
                      <div className="grid gap-1">
                        {searchResults.blogs.map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              navigate({ to: b.slug ? `/blogs/${b.slug}` : "/blogs" });
                            }}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-[#f0f6ff] transition-colors"
                          >
                            <span className="flex items-center gap-2.5 font-medium text-[#0f2238]">
                              <FileText className="h-4 w-4 text-[#0b4a8b]" />
                              {b.title}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#7c90a6]" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
