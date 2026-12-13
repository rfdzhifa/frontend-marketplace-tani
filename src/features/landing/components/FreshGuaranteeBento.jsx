import { ArrowUpRight, ClipboardList, MessageSquareQuote, Store, Tag } from "lucide-react";

const GUARANTEE_CARDS = [
  {
    icon: Store,
    title: "Profil Kebun Jelas",
    description:
      "Lihat informasi petani dan asal kebun langsung di setiap halaman produk sebelum membeli.",
  },
  {
    icon: Tag,
    title: "Stok & Harga Transparan",
    description:
      "Harga per satuan dan ketersediaan stok diperbarui langsung oleh petani penjual.",
  },
  {
    icon: ClipboardList,
    title: "Checkout & Pantau Pesanan",
    description:
      "Atur alamat pengiriman, lihat rincian ongkir, dan pantau status pesanan dari akunmu.",
  },
  {
    icon: MessageSquareQuote,
    title: "Ulasan Pembeli Asli",
    description:
      "Pembeli dapat memberikan rating dan ulasan setelah pesanan selesai diterima.",
  },
];

export function FreshGuaranteeBento() {
  return (
    <section
      id="cara-kerja"
      className="scroll-mt-24 border-t border-tuai-border/70 bg-surface py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Narrative */}
          <div className="space-y-5 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-tuai-border bg-tuai-subtle px-3.5 py-1.5 text-caption font-medium text-tuai-text-primary">
              <span
                className="h-2 w-2 rounded-full bg-tuai-forest"
                aria-hidden="true"
              />
              Cara Kerja Tuai
            </span>

            <h2 className="font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.025em] text-tuai-text-primary sm:text-[40px] sm:leading-[46px]">
              Belanja Hasil Tani Lebih Jelas dari Kebun ke Dapur
            </h2>

            <p className="text-body text-tuai-text-secondary">
              Telusuri hasil tani berdasarkan kategori, kenali profil kebun
              petani, lalu selesaikan checkout dengan rincian harga dan status
              pesanan yang transparan.
            </p>

            <div className="pt-1">
              <a
                href="#faq"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-tuai-ink px-5 text-body-sm font-semibold text-white transition-colors hover:bg-tuai-forest focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span>Pelajari Cara Kerja</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Sage Bento 2x2 Grid */}
          <div className="rounded-[24px] bg-tuai-sage-tint p-4 sm:rounded-[28px] sm:p-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {GUARANTEE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl bg-surface p-5 shadow-tuai-card sm:p-6"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-tuai-sage-tint text-tuai-forest">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-h4 font-semibold text-tuai-text-primary">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-body-sm leading-relaxed text-tuai-text-secondary">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
