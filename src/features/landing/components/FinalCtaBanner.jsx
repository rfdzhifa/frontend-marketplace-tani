import { Link } from "react-router";
import { ArrowUpRight, Star } from "lucide-react";
import { ROUTES } from "../../../constants/routes";

const MICRO_TRUST_ITEMS = [
  "Kirim Dingin 6°C",
  "Tanpa Minimum Order",
  "Garansi Ganti 6 Jam",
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
                Mulai Hari Ini · Panen Besok Pagi
              </span>

              <h2 className="font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.025em] text-white sm:text-[40px] sm:leading-[46px]">
                Siap Rasakan Segarnya Hasil Tuai Pagi Ini?
              </h2>

              <p className="max-w-lg text-body-sm leading-relaxed text-tuai-on-dark-muted sm:text-body">
                Pesan sebelum pukul 21.00 WIB agar petani mitra memetik pesananmu
                pukul 05.00 pagi dan tiba dingin di dapurmu.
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
              {/* Dark Glass Schedule Card */}
              <div className="rounded-2xl border border-white/10 bg-tuai-dark-card/85 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2 text-caption">
                  <span className="inline-flex items-center gap-2 font-medium text-tuai-on-dark">
                    <span
                      className="h-2 w-2 rounded-full bg-tuai-lime"
                      aria-hidden="true"
                    />
                    Jadwal Petik Besok · Lembang &amp; Ciwidey
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-tuai-on-dark-muted">
                    Suhu 6°C
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-display text-[22px] font-semibold text-white tabular sm:text-[26px]">
                      05.00 WIB
                    </p>
                    <p className="text-caption text-tuai-on-dark-muted">
                      Mulai Petik di Kebun
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-[22px] font-semibold text-tuai-lime tabular sm:text-[26px]">
                      &lt; 12 Jam
                    </p>
                    <p className="text-caption text-tuai-on-dark-muted">
                      Tiba di Pintu Rumah
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-4/5 rounded-full bg-tuai-lime" />
                  </div>
                  <p className="mt-2 text-[11px] text-tuai-on-dark-muted">
                    Slot panen besok tersisa 18 kuota pengiriman pagi
                  </p>
                </div>
              </div>

              {/* Crisp White Guarantee Card */}
              <div className="rounded-2xl bg-surface p-5 text-tuai-text-primary shadow-tuai-floating">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-tuai-sage-tint px-3 py-1 text-[11px] font-semibold text-tuai-forest">
                    Promo Order Pertama
                  </span>
                  <div className="flex items-center gap-1 text-caption font-semibold text-tuai-text-primary tabular">
                    <span>4.9</span>
                    <Star
                      className="h-3.5 w-3.5 fill-tuai-harvest text-tuai-harvest"
                      aria-hidden="true"
                    />
                    <span className="font-normal text-tuai-text-muted">
                      (12rb+)
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 font-display text-body font-semibold text-tuai-text-primary">
                  Gratis Ongkir Cold-Chain &amp; Garansi Segar 100%
                </h3>
                <p className="mt-1 text-caption leading-relaxed text-tuai-text-secondary">
                  Kurang segar saat tiba? Kirim foto dalam 6 jam, langsung kami
                  ganti baru tanpa ribet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
