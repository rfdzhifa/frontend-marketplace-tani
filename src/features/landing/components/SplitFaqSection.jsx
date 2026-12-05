import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { categoryPaketPanen } from "../../../assets/landing";
import { cn } from "../../../utils/cn";

const FAQ_TABS = [
  { id: "pembeli", label: "Pembeli" },
  { id: "pengiriman", label: "Pengiriman" },
  { id: "mitra", label: "Mitra Petani" },
];

const FAQ_ITEMS_BY_TAB = {
  pembeli: [
    {
      question: "Seberapa segar hasil panen yang dikirim Tuai?",
      answer:
        "Semua sayur dan buah dipetik langsung setiap pagi pukul 05.00 WIB oleh petani mitra, disortir kualitasnya, lalu dikirim berpendingin 6°C agar sampai di dapurmu dalam waktu kurang dari 12 jam.",
    },
    {
      question: "Area mana saja yang sudah terjangkau pengiriman hari yang sama?",
      answer:
        "Saat ini layanan pengantaran hari yang sama tersedia untuk wilayah Bandung Raya, Cimahi, dan sebagian Jabodetabek untuk pesanan yang masuk sebelum pukul 21.00 WIB.",
    },
    {
      question: "Bagaimana jika produk datang dalam kondisi kurang baik?",
      answer:
        "Kamu dilindungi Garansi Segar 100%. Cukup kirimkan foto produk dalam waktu maksimal 6 jam setelah pesanan diterima, dan tim kami akan langsung mengirimkan pengganti atau mengembalikan dana.",
    },
    {
      question: "Bagaimana cara petani bergabung menjadi mitra Tuai?",
      answer:
        "Petani dapat mendaftar melalui tombol Gabung Mitra Petani dengan memilih peran Penjual, melengkapi profil kebun, lalu tim kurasi kebun kami akan melakukan verifikasi lapangan.",
    },
  ],
  pengiriman: [
    {
      question: "Berapa batas waktu pemesanan untuk pengiriman besok pagi?",
      answer:
        "Pesanan yang dikonfirmasi sebelum pukul 21.00 WIB akan masuk daftar panen subuh pukul 05.00 WIB keesokan harinya dan dikirim pada kloter pagi.",
    },
    {
      question: "Mengapa pengiriman menggunakan armada suhu dingin 6°C?",
      answer:
        "Suhu 6°C memperlambat proses pelayuan alami pada sayuran daun dan menjaga kerenyahan buah tanpa bahan pengawet kimia tambahan.",
    },
    {
      question: "Apakah ada minimum pembelian untuk mendapatkan ongkir hemat?",
      answer:
        "Tidak ada minimum order untuk berbelanja di Tuai. Promo gratis ongkir tersedia otomatis untuk pesanan pertama dan paket mingguan tertentu.",
    },
  ],
  mitra: [
    {
      question: "Apa saja syarat bergabung menjadi mitra kebun Tuai?",
      answer:
        "Memiliki lahan budidaya aktif (perorangan maupun kelompok tani), menerapkan praktik panen bersih sesuai standar kebun mitra, dan siap memenuhi jadwal petik pagi.",
    },
    {
      question: "Kapan dana hasil panen dicairkan ke petani mitra?",
      answer:
        "Dana hasil panen diproses transparan sesuai pesanan yang selesai dan dicairkan ke rekening petani maksimal dalam 24 jam.",
    },
    {
      question: "Apakah petani mendapat dukungan kemasan dan pendampingan?",
      answer:
        "Ya, mitra mendapatkan panduan sortir pascapanen, standar pengemasan aman dingin, serta akses langsung ke dashboard manajemen produk dan pesanan.",
    },
  ],
};

export function SplitFaqSection() {
  const [activeTab, setActiveTab] = useState("pembeli");
  const [openIndex, setOpenIndex] = useState(0);

  const items = FAQ_ITEMS_BY_TAB[activeTab] || [];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setOpenIndex(0);
  };

  return (
    <section id="faq" className="scroll-mt-24 bg-tuai-subtle py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Narrative + Photo */}
          <div className="space-y-5 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-tuai-border bg-surface px-3.5 py-1.5 text-caption font-medium text-tuai-text-primary">
              <span
                className="h-2 w-2 rounded-full bg-tuai-forest"
                aria-hidden="true"
              />
              FAQ
            </span>

            <h2 className="font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.025em] text-tuai-text-primary sm:text-[40px] sm:leading-[46px]">
              Pertanyaan yang Sering Ditanyakan
            </h2>

            <p className="text-body-sm leading-relaxed text-tuai-text-secondary sm:text-body">
              Info singkat seputar jam petik pagi, pengiriman dingin 6°C, dan
              pendaftaran kebun mitra.
            </p>

            <div className="overflow-hidden rounded-[24px] border border-tuai-border bg-surface p-2 shadow-tuai-card">
              <img
                src={categoryPaketPanen}
                alt="Keranjang anyaman berisi sayuran dan buah segar hasil panen mitra Tuai"
                className="h-[220px] w-full rounded-[18px] object-cover sm:h-[250px]"
              />
            </div>
          </div>

          {/* Right Tabs + Accordion */}
          <div className="space-y-5 lg:col-span-7">
            <div
              role="tablist"
              aria-label="Kategori FAQ"
              className="flex flex-wrap items-center gap-2"
            >
              {FAQ_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleTabChange(tab.id)}
                    className={cn(
                      "cursor-pointer rounded-full px-4 py-2 text-caption font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none",
                      isActive
                        ? "bg-tuai-ink text-white"
                        : "border border-tuai-border bg-surface text-tuai-text-secondary hover:text-tuai-text-primary",
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              {items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-2xl border border-tuai-border bg-surface px-5 py-4 shadow-tuai-card transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none"
                    >
                      <span className="font-display text-body font-semibold text-tuai-text-primary">
                        {item.question}
                      </span>
                      <span
                        className={cn(
                          "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors",
                          isOpen
                            ? "bg-tuai-sage-tint text-tuai-forest"
                            : "bg-tuai-subtle text-tuai-text-secondary",
                        )}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <p className="mt-3 pr-10 text-body-sm leading-relaxed text-tuai-text-secondary">
                        {item.answer}
                      </p>
                    )}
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
