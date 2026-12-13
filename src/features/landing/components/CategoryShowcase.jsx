import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import {
  categoryBuahLokal,
  categoryPaketPanen,
  categorySayurHijau,
  categoryUmbiRempah,
} from "../../../assets/landing";
import { ROUTES } from "../../../constants/routes";

const CATEGORY_CARDS = [
  {
    title: "Sayuran Daun",
    subtitle: "Bayam, kangkung, sawi & lainnya",
    image: categorySayurHijau,
    to: `${ROUTES.MARKETPLACE}?category=sayuran`,
  },
  {
    title: "Buah Segar",
    subtitle: "Buah lokal pilihan dari kebun",
    image: categoryBuahLokal,
    to: `${ROUTES.MARKETPLACE}?category=buah`,
  },
  {
    title: "Umbi & Kacang",
    subtitle: "Kentang, ubi, singkong & kacang",
    image: categoryUmbiRempah,
    to: `${ROUTES.MARKETPLACE}?category=umbi`,
  },
  {
    title: "Beras & Bumbu",
    subtitle: "Beras organik & bumbu dapur",
    image: categoryPaketPanen,
    to: `${ROUTES.MARKETPLACE}?category=beras`,
  },
];

export function CategoryShowcase() {
  return (
    <section id="kategori" className="scroll-mt-24 bg-tuai-subtle py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-tuai-border bg-surface px-3.5 py-1.5 text-caption font-medium text-tuai-text-primary">
              <span
                className="h-2 w-2 rounded-full bg-tuai-forest"
                aria-hidden="true"
              />
              Kategori Pilihan
            </span>
            <h2 className="max-w-lg font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.025em] text-tuai-text-primary sm:text-[40px] sm:leading-[46px]">
              Semua Kebutuhan Dapur dari Kebun Terbaik
            </h2>
          </div>

          <Link
            to={ROUTES.MARKETPLACE}
            className="inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-tuai-border bg-surface px-5 text-body-sm font-semibold text-tuai-text-primary transition-colors hover:border-tuai-text-primary/40 hover:bg-white focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none"
          >
            <span>Lihat Semua Kategori</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {CATEGORY_CARDS.map((category) => (
            <Link
              key={category.title}
              to={category.to}
              className="group rounded-[20px] border border-tuai-border bg-surface p-3.5 shadow-tuai-card transition-all duration-200 hover:-translate-y-0.5 hover:border-tuai-forest/40 hover:shadow-tuai-hover focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none"
            >
              <div className="overflow-hidden rounded-2xl bg-tuai-subtle">
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-[186px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3.5 px-1 pb-1">
                <h3 className="font-display text-h4 font-semibold text-tuai-text-primary">
                  {category.title}
                </h3>
                <p className="mt-0.5 text-caption text-tuai-text-muted">
                  {category.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
