import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { settingsQ } from "@/lib/api/queries";

function extractIframeSrc(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (trimmed.startsWith("http")) return trimmed;
  const match = trimmed.match(/src=["']([^"']+)["']/i);
  return match?.[1] ?? null;
}

export function HomeLocationSection() {
  const { data: settings } = useQuery(settingsQ());

  const brandName =
    !settings?.website_name ||
    settings.website_name.toLowerCase().includes("nupun")
      ? "Srikrishna Seva Niketan"
      : settings.website_name;

  const address =
    settings?.address || "Salt Lake, Sector V & Park Street, Kolkata 700012";
  const phone = settings?.phone || "+91 85378 61040";
  const email = settings?.email || "support@srikrishnasevaniketan.in";
  const hours =
    settings?.working_hours && settings.working_hours.length > 0
      ? settings.working_hours.map((w) => `${w.day}: ${w.hours}`).join(" · ")
      : "Mon – Sun: Open 24 Hours (Home Care & Helpline)";

  const embedUrl =
    extractIframeSrc(settings?.google_map_embed) ||
    "https://www.openstreetmap.org/export/embed.html?bbox=88.3400%2C22.5400%2C88.4600%2C22.6150&layer=mapnik&marker=22.5726%2C88.4000";

  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${brandName} ${address}`
  )}`;

  return (
    <section className="bg-white pb-16 lg:pb-20">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Left Mint-Emerald Location Info Card matching screenshot */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#37be93] via-[#27ad82] to-[#138f68] p-7 sm:p-8 text-white shadow-[0_18px_40px_-20px_rgba(19,143,104,0.45)] flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/20">
                <MapPin className="h-5 w-5 text-white" />
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                Our Location
              </h2>
            </div>

            <div className="mt-6 space-y-4 text-sm text-white/95">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 mt-1 text-white/85" />
                <span className="leading-relaxed">{address}</span>
              </div>

              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-white/85" />
                <span>{phone}</span>
              </a>

              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-white/85" />
                <span className="break-all">{email}</span>
              </a>

              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 shrink-0 mt-1 text-white/85" />
                <span className="leading-relaxed">{hours}</span>
              </div>
            </div>
          </div>

          {/* Right Map Card with Floating Address Popup */}
          <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[310px] overflow-hidden rounded-3xl border border-[#dceee4] bg-[#eef7f3] shadow-sm">
            <iframe
              title={`${brandName} Location Map`}
              src={embedUrl}
              loading="lazy"
              className="absolute inset-0 h-full w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Floating White Map Marker Info Card */}
            <div className="relative z-10 pointer-events-none flex h-full items-end sm:items-center justify-center p-4">
              <div className="pointer-events-auto rounded-2xl border border-[#dceee4] bg-white/95 backdrop-blur-md px-5 py-3.5 shadow-lg max-w-xs text-center">
                <div className="font-display text-sm font-bold text-[#10241d]">
                  {brandName}
                </div>
                <p className="mt-1 text-xs text-[#5f746d] line-clamp-2">
                  {address}
                </p>
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#067a58] hover:underline"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
