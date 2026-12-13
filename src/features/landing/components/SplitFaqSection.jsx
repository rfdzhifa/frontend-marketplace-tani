import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { categoryPaketPanen } from "../../../assets/landing";
import { cn } from "../../../utils/cn";

const FAQ_TABS = [
  { id: "pembeli", label: "Pembeli" },
  { id: "pesanan", label: "Pesanan" },
  { id: "mitra", label: "Petani Penjual" },
];

const FAQ_ITEMS_BY_TAB = {
  pembeli: [
    {
      question: "Bagaimana cara berbelanja hasil tani di Tuai?",
      answer:
        "Kamu bisa langsung menelusuri produk di halaman Marketplace berdasarkan kategori atau pencarian, melihat detail produk dan profil kebun petani, lalu menambahkannya ke keranjang untuk checkout.",
    },
    {
      question: "Apakah harus membuat akun sebelum memesan?",
      answer:
        "Kamu bisa melihat katalog dan detail produk tanpa login. Untuk menambahkan barang ke keranjang, melakukan checkout, dan memantau pesanan, kamu perlu masuk atau mendaftar akun terlebih dahulu.",
    },
    {
      question: "Bagaimana cara melihat informasi petani penjual?",
      answer:
        "Di setiap halaman detail produk terdapat tautan menuju profil kebun petani agar kamu bisa mengenal asal kebun dan daftar komoditas lain yang dijual petani tersebut.",
    },
    {
      question: "Apakah pembeli bisa memberikan ulasan produk?",
      answer:
        "Bisa. Setelah pesanan berstatus selesai, kamu dapat memberikan rating dan ulasan langsung dari halaman detail pesanan untuk membantu pembeli lain.",
    },
  ],
  pesanan: [
    {
      question: "Bagaimana perhitungan ongkos kirim saat checkout?",
      answer:
        "Ongkos kirim dihitung dan ditampilkan secara transparan pada halaman checkout serta rincian pesanan sebelum kamu menyelesaikan pembayaran.",
    },
    {
      question: "Di mana saya bisa memantau status pesanan saya?",
      answer:
        "Seluruh riwayat dan status pesanan dapat dipantau melalui menu Pesanan Saya di akunmu, mulai dari pesanan diproses hingga selesai.",
    },
    {
      question: "Apakah saya bisa menyimpan alamat pengiriman?",
      answer:
        "Ya, kamu dapat mengelola alamat pengiriman melalui halaman Profil maupun langsung memilihnya saat melakukan checkout.",
    },
  ],
  mitra: [
    {
      question: "Bagaimana cara mendaftar sebagai petani penjual di Tuai?",
      answer:
        "Klik tombol Gabung Mitra Petani atau pilih peran Penjual saat mendaftar akun, lalu lengkapi verifikasi OTP dan data profil kebunmu.",
    },
    {
      question: "Fitur apa saja yang tersedia di dashboard penjual?",
      answer:
        "Petani penjual dapat mengelola profil kebun, menambah atau memperbarui produk beserta stok dan harga, memproses pesanan masuk, melihat ulasan pembeli, serta memantau ringkasan pendapatan bersih.",
    },
    {
      question: "Apakah stok dan harga produk bisa diubah sewaktu-waktu?",
      answer:
        "Bisa. Penjual memiliki kendali penuh untuk memperbarui harga, stok, deskripsi, maupun ketersediaan produk kapan saja melalui menu Produk Saya.",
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
