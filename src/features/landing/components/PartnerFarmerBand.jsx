import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { partnerFarmer } from "../../../assets/landing";
import { ROUTES } from "../../../constants/routes";

export function PartnerFarmerBand() {
  return (
    <section
      id="mitra-petani"
      className="scroll-mt-24 bg-tuai-dark-band py-16 text-tuai-on-dark sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Top Split Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-tuai-dark-card px-3.5 py-1.5 text-caption font-medium text-tuai-on-dark">
              <span
                className="h-2 w-2 rounded-full bg-tuai-lime"
                aria-hidden="true"
              />
              Untuk Petani Penjual
            </span>
            <h2 className="font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.025em] text-white sm:text-[40px] sm:leading-[46px]">
              Jual Hasil Panen Langsung ke Pembeli
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <p className="text-body-sm leading-relaxed text-tuai-on-dark-muted sm:text-body">
              Kelola profil kebun, daftar komoditas, pesanan masuk, hingga
              ringkasan pendapatan bersih dari satu dashboard penjual.
            </p>
            <div>
              <Link
                to={`${ROUTES.REGISTER}?role=SELLER`}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-tuai-lime px-5 text-body-sm font-semibold text-tuai-ink transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-tuai-lime focus-visible:ring-offset-2 focus-visible:ring-offset-tuai-dark-band focus-visible:outline-none"
              >
                <span>Gabung Mitra Petani</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Farmer Showcase Photo + Overlays */}
        <div className="relative mt-10 overflow-hidden rounded-[24px] sm:rounded-[32px]">
          <img
            src={partnerFarmer}
            alt="Petani mitra Tuai memanen sayuran hijau segar di kebun"
            className="h-[260px] w-full object-cover sm:h-[380px] lg:h-[460px]"
          />

          {/* Desktop Top-Right Floating KPI Card */}
          <div className="absolute top-6 right-6 hidden w-[260px] rounded-2xl bg-surface p-5 text-tuai-text-primary shadow-tuai-floating lg:block">
            <p className="font-display text-h4 font-semibold text-tuai-text-primary">
              Dashboard Penjual
            </p>
            <p className="mt-1.5 text-body-sm leading-snug text-tuai-text-secondary">
              Kelola produk, stok, pesanan masuk, dan ulasan pembeli
            </p>
          </div>

          {/* Desktop Bottom-Left Dark Glass Caption */}
          <div className="absolute bottom-6 left-6 hidden max-w-md rounded-2xl border border-white/10 bg-tuai-dark-card/85 p-5 text-white backdrop-blur-md lg:block">
            <p className="text-caption font-semibold text-tuai-lime">
              Profil Kebun Terintegrasi
            </p>
            <p className="mt-1.5 text-body-sm leading-relaxed text-tuai-on-dark">
              Daftarkan akun penjual, lengkapi informasi kebun, dan tampilkan
              hasil panenmu langsung di katalog Tuai.
            </p>
          </div>
        </div>

        {/* Mobile Stacked Cards (Zero Overlap) */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
          <div className="rounded-2xl bg-surface p-4 text-tuai-text-primary">
            <p className="font-display text-body font-semibold">
              Dashboard Penjual
            </p>
            <p className="mt-1 text-caption text-tuai-text-secondary">
              Kelola produk, stok, pesanan masuk, dan ulasan pembeli
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-tuai-dark-card p-4">
            <p className="text-caption font-semibold text-tuai-lime">
              Profil Kebun Terintegrasi
            </p>
            <p className="mt-1 text-caption leading-relaxed text-tuai-on-dark-muted">
              Daftarkan akun penjual, lengkapi informasi kebun, dan tampilkan
              hasil panenmu langsung di katalog Tuai.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
