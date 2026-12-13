import { Link } from "react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import { Alert } from "../../../components/atoms/Alert";
import { Button } from "../../../components/atoms/Button";
import { ImageWithFallback } from "../../../components/atoms/ImageWithFallback";
import { Skeleton } from "../../../components/atoms/Skeleton";
import { Spinner } from "../../../components/atoms/Spinner";
import { ROUTES } from "../../../constants/routes";
import { formatRupiah } from "../../marketplace";
import { cn } from "../../../utils/cn";

const HARVEST_FILTERS = [
  { label: "Semua", value: "" },
  { label: "Sayuran Daun", value: "sayuran" },
  { label: "Buah Segar", value: "buah" },
  { label: "Umbi & Kacang", value: "umbi" },
  { label: "Beras Organik", value: "beras" },
  { label: "Bumbu Dapur", value: "bumbu" },
];

function HarvestCardSkeleton() {
  return (
    <div className="rounded-[20px] border border-tuai-border bg-surface p-3.5 shadow-tuai-card">
      <Skeleton className="h-[192px] w-full rounded-2xl" />
      <div className="mt-3.5 space-y-2 px-1">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3.5 w-1/2" />
        <div className="flex items-center justify-between pt-2">
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-9 w-9 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function TodayHarvestSection({
  products = [],
  totalCount = 0,
  activeCategory = "",
  onSelectCategory,
  isLoading = false,
  isError = false,
  onRetry,
  onProductClick,
  onQuickAdd,
  addingProductId = null,
}) {
  const visibleProducts = products.slice(0, 4);

  return (
    <section id="produk" className="scroll-mt-24 bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-tuai-border bg-tuai-subtle px-3.5 py-1.5 text-caption font-medium text-tuai-text-primary">
              <span
                className="h-2 w-2 rounded-full bg-tuai-forest"
                aria-hidden="true"
              />
              Pilihan Hasil Tani
            </span>
            <h2 className="max-w-xl font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.025em] text-tuai-text-primary sm:text-[40px] sm:leading-[46px]">
              Produk Segar Tersedia di Katalog
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter kategori panen hari ini"
            className="flex flex-wrap items-center gap-2"
          >
            {HARVEST_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.value;
              return (
                <button
                  key={filter.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory?.(filter.value)}
                  className={cn(
                    "cursor-pointer rounded-full px-4 py-2 text-caption font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none",
                    isActive
                      ? "bg-tuai-ink text-white"
                      : "border border-tuai-border bg-surface text-tuai-text-secondary hover:bg-tuai-subtle hover:text-tuai-text-primary",
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content States */}
        {isLoading ? (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {Array.from({ length: 4 }).map((_, index) => (
              <HarvestCardSkeleton key={index} />
            ))}
          </div>
        ) : isError ? (
          <div className="mt-8 rounded-2xl border border-tuai-border bg-tuai-subtle p-6 sm:mt-10">
            <Alert tone="danger">
              Gagal memuat daftar produk panen hari ini. Silakan coba lagi.
            </Alert>
            {onRetry && (
              <div className="mt-4">
                <Button variant="secondary" size="sm" onClick={onRetry}>
                  Coba Lagi
                </Button>
              </div>
            )}
          </div>
        ) : visibleProducts.length === 0 ? (
          <div className="mt-8 rounded-[20px] border border-tuai-border bg-tuai-subtle px-6 py-12 text-center sm:mt-10">
            <p className="font-display text-h4 font-semibold text-tuai-text-primary">
              Belum ada komoditas untuk kategori ini
            </p>
            <p className="mt-1.5 text-body-sm text-tuai-text-secondary">
              Lihat seluruh hasil panen petani mitra kami di halaman katalog.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {activeCategory !== "" && onSelectCategory && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onSelectCategory("")}
                >
                  Tampilkan Semua
                </Button>
              )}
              <Link
                to={ROUTES.MARKETPLACE}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-tuai-ink px-4 text-body-sm font-semibold text-white transition-colors hover:bg-tuai-forest"
              >
                <span>Lihat Semua Produk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {visibleProducts.map((product) => {
              const isOutOfStock = !product.isAvailable;
              const isLowStock =
                product.isAvailable &&
                typeof product.stock === "number" &&
                product.stock > 0 &&
                product.stock <= 5;
              const isAdding = addingProductId === product.id;

              return (
                <article
                  key={product.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onProductClick?.(product.id)}
                  onKeyDown={(e) => {
                    if (
                      e.target !== e.currentTarget &&
                      e.target.tagName === "BUTTON"
                    ) {
                      return;
                    }
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onProductClick?.(product.id);
                    }
                  }}
                  className={cn(
                    "group flex cursor-pointer flex-col justify-between rounded-[20px] border border-tuai-border bg-surface p-3.5 shadow-tuai-card transition-all duration-200 hover:-translate-y-0.5 hover:border-tuai-forest/40 hover:shadow-tuai-hover focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none",
                    isOutOfStock && "opacity-75",
                  )}
                >
                  <div>
                    <div className="relative overflow-hidden rounded-2xl bg-tuai-subtle">
                      <ImageWithFallback
                        src={product.imageUrl}
                        alt={product.name}
                        aspectRatio={4 / 3}
                        className="rounded-2xl transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span
                        className={cn(
                          "absolute top-2.5 left-2.5 inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm",
                          isOutOfStock
                            ? "bg-danger-600 text-white"
                            : isLowStock
                              ? "bg-amber-100 text-amber-900"
                              : "bg-tuai-forest text-white",
                        )}
                      >
                        {isOutOfStock
                          ? "Stok Habis"
                          : isLowStock
                            ? "Panen Terbatas"
                            : "Panen Pagi"}
                      </span>
                    </div>

                    <div className="mt-3.5 px-1">
                      <h3 className="line-clamp-1 font-display text-body font-semibold text-tuai-text-primary">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-caption text-tuai-text-muted">
                        {product.seller?.name || "Kebun Mitra Lokal"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between px-1 pb-1">
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-body font-bold text-tuai-text-primary tabular">
                        {formatRupiah(product.price)}
                      </span>
                      {product.unit && (
                        <span className="text-caption text-tuai-text-muted">
                          / {product.unit}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={isOutOfStock || isAdding}
                      aria-label={`Tambah ${product.name} ke keranjang`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickAdd?.(product);
                      }}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-tuai-lime text-tuai-ink transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-tuai-border disabled:text-tuai-text-muted"
                    >
                      {isAdding ? (
                        <Spinner className="h-4 w-4 text-tuai-ink" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            to={ROUTES.MARKETPLACE}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-tuai-border bg-surface px-6 text-body-sm font-semibold text-tuai-text-primary transition-colors hover:border-tuai-text-primary/40 hover:bg-tuai-subtle focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none"
          >
            <span>
              Lihat {totalCount > 0 ? `${totalCount}+` : "48+"} Komoditas Hari
              Ini
            </span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
