import { MessageSquare, Star } from "lucide-react";
import { Skeleton } from "../../../components/atoms/Skeleton";
import { cn } from "../../../utils/cn";

export function SellerReviewSummaryCard({
  summary = { averageRating: 0, totalReviews: 0 },
  isLoading = false,
}) {
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        aria-busy="true"
        aria-label="Memuat ringkasan ulasan"
      >
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
      </div>
    );
  }

  const average = Number(summary?.averageRating || 0);
  const totalReviews = Number(summary?.totalReviews || 0);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="border-border bg-surface rounded-2xl border p-5 sm:p-6 flex items-center gap-4">
        <div className="bg-warning-50 text-star flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
          <Star className="h-6 w-6 fill-star" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <p className="text-caption font-medium text-ink-muted">
            Rating Rata-rata
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-h2 font-bold text-ink tabular">
              {totalReviews > 0 ? average.toFixed(1).replace(".", ",") : "0,0"}
            </span>
            <span className="text-body-sm text-ink-muted">/ 5,0</span>
          </div>
          <div className="flex items-center gap-0.5" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={cn(
                  "h-3.5 w-3.5",
                  star <= Math.round(average)
                    ? "fill-star text-star"
                    : "fill-none text-border",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="border-border bg-surface rounded-2xl border p-5 sm:p-6 flex items-center gap-4">
        <div className="bg-primary-50 text-primary-600 flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
          <MessageSquare className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <p className="text-caption font-medium text-ink-muted">
            Total Ulasan Diterima
          </p>
          <p className="text-h2 font-bold text-ink tabular">{totalReviews}</p>
          <p className="text-caption text-ink-soft">
            Dari seluruh produk kebun Anda
          </p>
        </div>
      </div>
    </div>
  );
}
