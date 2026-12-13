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
              Marketplace Hasil Tani Lokal
            </span>

            <h1 className="font-display text-[36px] leading-[1.08] font-semibold tracking-[-0.03em] text-tuai-text-primary sm:text-[52px] lg:text-[58px] lg:leading-[62px]">
              Hasil Tani Segar Langsung dari Petani Lokal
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
                <strong className="font-semibold text-tuai-text-primary">
                  Terhubung Langsung
                </strong>{" "}
                dengan Kebun Petani
              </p>
            </div>

            <p className="max-w-md text-body text-tuai-text-secondary">
              Temukan sayuran, buah, umbi, beras, hingga bumbu dapur dengan
              harga dan stok transparan langsung dari petani lokal.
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

          {/* Mobile Compact Pill */}
          <div className="absolute top-3 right-3 inline-flex items-center gap-2 rounded-full bg-tuai-dark-card/90 px-3 py-1.5 text-caption font-medium text-white backdrop-blur-md lg:hidden">
            <span className="h-2 w-2 rounded-full bg-tuai-lime" aria-hidden="true" />
            <span>Langsung dari Petani</span>
          </div>

          {/* Desktop Top-Right Card: Transparansi Harga */}
          <div className="absolute top-6 right-6 hidden w-[268px] rounded-2xl border border-white/10 bg-tuai-dark-card/85 p-4 text-white shadow-tuai-floating backdrop-blur-md lg:block">
            <div className="flex items-center justify-between text-caption">
              <span className="text-tuai-on-dark-muted">Sumber Produk</span>
              <span className="font-semibold text-tuai-lime">Langsung</span>
            </div>
            <p className="mt-2 font-display text-h4 font-semibold text-white">
              Kebun ke Pembeli
            </p>
            <p className="mt-1 text-caption text-tuai-on-dark-muted">
              Harga &amp; stok diperbarui langsung oleh penjual petani
            </p>
          </div>

          {/* Desktop Bottom-Left Card: Katalog Hasil Tani */}
          <div className="absolute bottom-6 left-6 hidden w-[268px] rounded-2xl border border-white/10 bg-tuai-dark-card/90 p-5 text-white shadow-tuai-floating backdrop-blur-md lg:block">
            <div className="flex items-center gap-2 text-caption text-tuai-on-dark-muted">
              <span className="h-2 w-2 rounded-full bg-tuai-lime" aria-hidden="true" />
              <span>Katalog Tuai</span>
            </div>
            <p className="mt-2 font-display text-h4 font-semibold text-white">
              Sayur, Buah &amp; Pangan
            </p>
            <p className="mt-1 text-caption text-tuai-on-dark-muted">
              Pilih kategori sesuai kebutuhan dapurmu
            </p>
            <Link
              to={ROUTES.MARKETPLACE}
              className="mt-4 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-surface text-caption font-semibold text-tuai-ink transition-colors hover:bg-tuai-lime"
            >
              <span>Lihat Katalog</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Desktop Bottom-Right Card: Profil Kebun Terbuka */}
          <div className="absolute right-6 bottom-6 hidden w-[240px] rounded-2xl bg-surface p-5 shadow-tuai-floating lg:block">
            <p className="font-display text-h4 font-semibold text-tuai-text-primary">
              Profil Kebun Jelas
            </p>
            <p className="mt-1 text-caption text-tuai-text-secondary">
              Kenali petani asal produk sebelum membeli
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
              <span className="text-caption font-semibold text-tuai-forest">
                5 Kategori
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Stacked Cards (Zero Overlap) */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
          <div className="flex items-center justify-between rounded-2xl bg-tuai-dark-card p-4 text-white">
            <div>
              <p className="text-caption text-tuai-on-dark-muted">
                Katalog Tuai
              </p>
              <p className="mt-0.5 font-display text-body font-semibold">
                Sayur, Buah &amp; Pangan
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
              <p className="font-display text-body font-semibold text-tuai-text-primary">
                Profil Kebun Jelas
              </p>
              <p className="text-caption text-tuai-text-secondary">
                Langsung dari petani lokal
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
