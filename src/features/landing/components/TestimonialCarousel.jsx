import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import {
  partnerFarmer,
  testimonialDedi,
  testimonialRina,
} from "../../../assets/landing";
import { cn } from "../../../utils/cn";

const TESTIMONIALS = [
  {
    name: "Rina Kusuma",
    role: "Pembeli · Bandung Utara",
    badge: "Pembeli",
    quote:
      "Cari sayur dan buah segar jadi lebih mudah. Profil kebun dan informasi stoknya jelas sebelum saya masukkan ke keranjang.",
    image: testimonialRina,
  },
  {
    name: "Pak Dedi Santoso",
    role: "Petani Penjual · Kebun Lembang",
    badge: "Petani Penjual",
    quote:
      "Lewat dashboard penjual, saya bisa atur daftar produk, perbarui stok hasil kebun, dan pantau pesanan masuk dengan lebih rapi.",
    image: testimonialDedi,
  },
  {
    name: "Bu Sari Wulandari",
    role: "Petani Penjual · Kebun Ciwidey",
    badge: "Petani Penjual",
    quote:
      "Pembeli bisa langsung melihat profil kebun kami dan memberi ulasan setelah pesanan selesai, sehingga kepercayaan pembeli ikut terjaga.",
    image: partnerFarmer,
  },
  {
    name: "Hendra Pratama",
    role: "Pembeli · Cimahi",
    badge: "Pembeli",
    quote:
      "Filter kategorinya membantu banget saat belanja kebutuhan dapur mingguan, mulai dari sayuran daun sampai bumbu dapur.",
    image: testimonialRina,
  },
];

export function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIALS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const firstItem = TESTIMONIALS[activeIndex];
  const secondItem = TESTIMONIALS[(activeIndex + 1) % total];

  const renderCard = (item, extraClassName = "") => (
    <article
      key={item.name}
      className={cn(
        "flex flex-col gap-5 rounded-[24px] border border-tuai-border bg-surface p-5 shadow-tuai-card sm:flex-row sm:items-stretch sm:p-6",
        extraClassName,
      )}
    >
      <div className="shrink-0 overflow-hidden rounded-2xl bg-tuai-subtle sm:w-[190px]">
        <img
          src={item.image}
          alt={item.name}
          className="h-[210px] w-full object-cover sm:h-full"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className="flex items-center gap-0.5 text-tuai-harvest"
              aria-label="Rating 5 dari 5"
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="rounded-full border border-tuai-border bg-tuai-subtle px-2.5 py-1 text-[11px] font-medium text-tuai-text-secondary">
              {item.badge}
            </span>
          </div>

          <blockquote className="text-body-sm leading-relaxed text-tuai-text-primary sm:text-body">
            “{item.quote}”
          </blockquote>
        </div>

        <div className="border-t border-tuai-border/70 pt-3">
          <p className="font-display text-body font-semibold text-tuai-text-primary">
            {item.name}
          </p>
          <p className="text-caption text-tuai-text-muted">{item.role}</p>
        </div>
      </div>
    </article>
  );

  return (
    <section className="bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-tuai-border bg-tuai-subtle px-3.5 py-1.5 text-caption font-medium text-tuai-text-primary">
              <span
                className="h-2 w-2 rounded-full bg-tuai-forest"
                aria-hidden="true"
              />
              Cerita Mereka
            </span>
            <h2 className="max-w-xl font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.025em] text-tuai-text-primary sm:text-[40px] sm:leading-[46px]">
              Pengalaman Pembeli &amp; Petani di Tuai
            </h2>
          </div>

          <div className="flex items-center justify-between gap-4 lg:justify-end">
            <p className="max-w-[230px] text-caption leading-relaxed text-tuai-text-secondary">
              Cerita pengguna yang berbelanja maupun menjual hasil panennya
              melalui platform Tuai.
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Testimoni sebelumnya"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-tuai-border bg-surface text-tuai-text-primary transition-colors hover:bg-tuai-subtle focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Testimoni berikutnya"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-tuai-lime text-tuai-ink transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-2">
          {renderCard(firstItem)}
          {renderCard(secondItem, "hidden lg:flex")}
        </div>

        {/* Counter & Dots */}
        <div className="mt-6 flex items-center justify-between">
          <p className="text-caption font-medium text-tuai-text-muted tabular">
            <strong className="font-semibold text-tuai-text-primary">
              {String(activeIndex + 1).padStart(2, "0")}
            </strong>{" "}
            / {String(total).padStart(2, "0")}
          </p>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Pilih testimoni">
            {TESTIMONIALS.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Tampilkan testimoni ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none",
                    isCurrent
                      ? "w-6 bg-tuai-ink"
                      : "w-2 bg-tuai-border hover:bg-tuai-text-muted",
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
