import { Link } from "react-router";
import { ArrowUpRight, Star } from "lucide-react";
import {
  categoryBuahLokal,
  categoryPaketPanen,
  categorySayurHijau,
  heroTerraces,
} from "../../../assets/landing";
import { ROUTES } from "../../../constants/routes";

const AVATAR_PREVIEWS = [
  { src: categorySayurHijau, alt: "Pembeli sayur segar" },
  { src: categoryBuahLokal, alt: "Pembeli buah lokal" },
  { src: categoryPaketPanen, alt: "Pembeli paket panen" },
];

export function LandingHero() {
  return (
    <section
      id="beranda"
      className="scroll-mt-24 bg-surface pt-4 pb-14 sm:pt-8 sm:pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Top Split Narrative Row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="space-y-5 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-tuai-border bg-tuai-subtle px-3.5 py-1.5 text-caption font-medium text-tuai-text-primary">
              <span
                className="h-2 w-2 rounded-full bg-tuai-forest"
                aria-hidden="true"
              />
              Panen Pagi · Langsung dari Kebun Lokal
            </span>

            <h1 className="font-display text-[36px] leading-[1.08] font-semibold tracking-[-0.03em] text-tuai-text-primary sm:text-[52px] lg:text-[58px] lg:leading-[62px]">
              Hasil Tuai Segar Langsung dari Petani Lokal
            </h1>
          </div>

          <div className="space-y-5 lg:col-span-5 lg:pb-1">
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-1.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-tuai-harvest ring-2 ring-surface">
                  <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                </span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-tuai-sage-tint ring-2 ring-surface">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-tuai-forest"
                    aria-hidden="true"
                  />
                </span>
              </div>
              <p className="text-body-sm text-tuai-text-secondary">
                <strong className="font-semibold text-tuai-text-primary tabular">
                  99.2%
                </strong>{" "}
                Pesanan Tiba Segar
              </p>
            </div>

            <p className="max-w-md text-body text-tuai-text-secondary">
              Dipetik setiap pagi dari kebun mitra Jawa Barat &amp; Jawa Tengah,
              dikirim dingin &lt; 12 jam sampai dapurmu.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={ROUTES.MARKETPLACE}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-tuai-lime px-5 text-body-sm font-semibold text-tuai-ink transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span>Belanja Sekarang</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={`${ROUTES.REGISTER}?role=SELLER`}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-tuai-border bg-surface px-5 text-body-sm font-semibold text-tuai-text-primary transition-colors hover:border-tuai-text-primary/40 hover:bg-tuai-subtle focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span>Gabung Mitra Petani</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Framed Hero Image with Desktop Floating Cards */}
        <div className="relative mt-8 overflow-hidden rounded-[24px] sm:mt-10 sm:rounded-[32px]">
          <img
            src={heroTerraces}
            alt="Hamparan kebun terasering petani mitra Tuai di pagi hari"
            className="h-[260px] w-full object-cover sm:h-[400px] lg:h-[520px]"
          />

          {/* Mobile Compact Cold-Chain Pill */}
          <div className="absolute top-3 right-3 inline-flex items-center gap-2 rounded-full bg-tuai-dark-card/90 px-3 py-1.5 text-caption font-medium text-white backdrop-blur-md lg:hidden">
            <span className="h-2 w-2 rounded-full bg-tuai-lime" aria-hidden="true" />
            <span className="tabular">6°C Cold-Chain</span>
          </div>

          {/* Desktop Top-Right Card: Cold-Chain */}
          <div className="absolute top-6 right-6 hidden w-[268px] rounded-2xl border border-white/10 bg-tuai-dark-card/85 p-4 text-white shadow-tuai-floating backdrop-blur-md lg:block">
            <div className="flex items-center justify-between text-caption">
              <span className="text-tuai-on-dark-muted">Suhu Kirim Dingin</span>
              <span className="font-semibold text-tuai-lime">Cold-Chain</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-display text-[32px] leading-none font-semibold tabular">
                6°C
              </span>
              <span className="text-caption text-tuai-on-dark-muted">
                Terjaga Segar
              </span>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-4/5 rounded-full bg-tuai-lime" />
            </div>
          </div>

          {/* Desktop Bottom-Left Card: 48+ Komoditas Aktif */}
          <div className="absolute bottom-6 left-6 hidden w-[268px] rounded-2xl border border-white/10 bg-tuai-dark-card/90 p-5 text-white shadow-tuai-floating backdrop-blur-md lg:block">
            <div className="flex items-center gap-2 text-caption text-tuai-on-dark-muted">
              <span className="h-2 w-2 rounded-full bg-tuai-lime" aria-hidden="true" />
              <span>Panen Pagi · Lembang</span>
            </div>
            <p className="mt-2 font-display text-h4 font-semibold text-white">
              48+ Komoditas Aktif
            </p>
            <p className="mt-0.5 text-caption text-tuai-on-dark-muted">
              Siap petik pukul 05.00 WIB
            </p>
            <div className="mt-3 flex items-center justify-between text-caption">
              <span className="text-tuai-on-dark-muted">Indeks Segar</span>
              <span className="font-semibold text-tuai-lime tabular">98%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-[96%] rounded-full bg-tuai-lime" />
            </div>
            <Link
              to={ROUTES.MARKETPLACE}
              className="mt-4 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-surface text-caption font-semibold text-tuai-ink transition-colors hover:bg-tuai-lime"
            >
              <span>Lihat Katalog</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Desktop Bottom-Right Card: 4.9 Pembeli Puas */}
          <div className="absolute right-6 bottom-6 hidden w-[240px] rounded-2xl bg-surface p-5 shadow-tuai-floating lg:block">
            <div className="flex items-center gap-2">
              <span className="font-display text-[32px] leading-none font-semibold text-tuai-text-primary tabular">
                4.9
              </span>
              <Star
                className="h-5 w-5 fill-tuai-harvest text-tuai-harvest"
                aria-hidden="true"
              />
            </div>
            <p className="mt-1 text-caption font-medium text-tuai-text-secondary">
              Pembeli Puas
            </p>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex -space-x-2">
                {AVATAR_PREVIEWS.map((avatar) => (
                  <img
                    key={avatar.alt}
                    src={avatar.src}
                    alt={avatar.alt}
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-surface"
                  />
                ))}
              </div>
              <span className="text-body-sm font-semibold text-tuai-text-primary tabular">
                12rb+
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Stacked KPI Cards (Zero Overlap) */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
          <div className="flex items-center justify-between rounded-2xl bg-tuai-dark-card p-4 text-white">
            <div>
              <p className="text-caption text-tuai-on-dark-muted">
                Panen Pagi · Lembang
              </p>
              <p className="mt-0.5 font-display text-body font-semibold">
                48+ Komoditas Aktif
              </p>
            </div>
            <Link
              to={ROUTES.MARKETPLACE}
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-tuai-lime px-3.5 text-caption font-semibold text-tuai-ink"
            >
              <span>Katalog</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-tuai-border bg-surface p-4 shadow-tuai-card">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-h3 font-semibold text-tuai-text-primary tabular">
                  4.9
                </span>
                <Star
                  className="h-4 w-4 fill-tuai-harvest text-tuai-harvest"
                  aria-hidden="true"
                />
              </div>
              <p className="text-caption text-tuai-text-secondary">
                12rb+ Pembeli Puas
              </p>
            </div>
            <div className="flex -space-x-2">
              {AVATAR_PREVIEWS.map((avatar) => (
                <img
                  key={avatar.alt}
                  src={avatar.src}
                  alt={avatar.alt}
                  className="h-8 w-8 rounded-full object-cover ring-2 ring-surface"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
