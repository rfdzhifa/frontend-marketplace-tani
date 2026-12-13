import { Link } from "react-router";
import { ArrowUpRight, Star } from "lucide-react";
import { ROUTES } from "../../../constants/routes";

const MICRO_TRUST_ITEMS = [
  "Langsung dari Petani",
  "Profil Kebun Terbuka",
  "Pantau Status Pesanan",
];

export function FinalCtaBanner() {
  return (
    <section className="bg-surface pt-14 pb-4 sm:pt-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px] bg-tuai-dark-band p-6 text-tuai-on-dark shadow-tuai-floating sm:rounded-[32px] sm:p-10 lg:p-12">
          {/* Subtle Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-tuai-lime/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-tuai-forest/60 blur-3xl"
          />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left Narrative */}
            <div className="space-y-6 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-tuai-dark-card px-3.5 py-1.5 text-caption font-medium text-tuai-on-dark">
                <span
                  className="h-2 w-2 rounded-full bg-tuai-lime"
                  aria-hidden="true"
                />
                Mulai di Tuai
              </span>

              <h2 className="font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.025em] text-white sm:text-[40px] sm:leading-[46px]">
                Siap Jelajahi Hasil Tani Lokal di Tuai?
              </h2>

              <p className="max-w-lg text-body-sm leading-relaxed text-tuai-on-dark-muted sm:text-body">
                Telusuri sayuran, buah, umbi, beras, hingga bumbu dapur langsung
                dari kebun petani, atau daftarkan kebunmu sebagai penjual.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={ROUTES.MARKETPLACE}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-tuai-lime px-5 text-body-sm font-semibold text-tuai-ink transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-tuai-lime focus-visible:ring-offset-2 focus-visible:ring-offset-tuai-dark-band focus-visible:outline-none"
                >
                  <span>Belanja Sekarang</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`${ROUTES.REGISTER}?role=SELLER`}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-5 text-body-sm font-semibold text-white transition-colors hover:bg-white/[0.14] focus-visible:ring-2 focus-visible:ring-tuai-lime focus-visible:ring-offset-2 focus-visible:ring-offset-tuai-dark-band focus-visible:outline-none"
                >
                  <span>Gabung Mitra Petani</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-caption text-tuai-on-dark-muted">
                {MICRO_TRUST_ITEMS.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-tuai-lime"
                      aria-hidden="true"
                    />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Hybrid Layered Bento Stack */}
            <div className="space-y-4 lg:col-span-5">
              {/* Dark Glass Buyer Flow Card */}
              <div className="rounded-2xl border border-white/10 bg-tuai-dark-card/85 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2 text-caption">
                  <span className="inline-flex items-center gap-2 font-medium text-tuai-on-dark">
                    <span
                      className="h-2 w-2 rounded-full bg-tuai-lime"
                      aria-hidden="true"
                    />
                    Alur Belanja Pembeli
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-tuai-on-dark-muted">
                    Marketplace
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-display text-[20px] font-semibold text-white sm:text-[22px]">
                      Pilih Produk
                    </p>
                    <p className="text-caption text-tuai-on-dark-muted">
                      Filter kategori &amp; cek kebun
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-[20px] font-semibold text-tuai-lime sm:text-[22px]">
                      Checkout Jelas
                    </p>
                    <p className="text-caption text-tuai-on-dark-muted">
                      Pantau status &amp; beri ulasan
                    </p>
                  </div>
                </div>
              </div>

              {/* Crisp White Seller Info Card */}
              <div className="rounded-2xl bg-surface p-5 text-tuai-text-primary shadow-tuai-floating">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-tuai-sage-tint px-3 py-1 text-[11px] font-semibold text-tuai-forest">
                    Untuk Petani Penjual
                  </span>
                  <div className="flex items-center gap-1 text-caption font-semibold text-tuai-text-primary">
                    <Star
                      className="h-3.5 w-3.5 fill-tuai-harvest text-tuai-harvest"
                      aria-hidden="true"
                    />
                    <span>Dashboard Kebun</span>
                  </div>
                </div>

                <h3 className="mt-3 font-display text-body font-semibold text-tuai-text-primary">
                  Kelola Katalog, Pesanan &amp; Profil Kebun
                </h3>
                <p className="mt-1 text-caption leading-relaxed text-tuai-text-secondary">
                  Daftar sebagai penjual, perbarui stok hasil panen kapan saja,
                  dan pantau pesanan masuk dalam satu tempat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
