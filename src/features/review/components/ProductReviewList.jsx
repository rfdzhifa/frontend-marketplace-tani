import { MessageSquare, Star } from "lucide-react";
import { Alert } from "../../../components/atoms/Alert";
import { Button } from "../../../components/atoms/Button";
import { Skeleton } from "../../../components/atoms/Skeleton";
import { Pagination } from "../../../components/molecules/Pagination";
import { formatDate } from "../../../utils/formatDate";
import { cn } from "../../../utils/cn";

function ReviewStarsRow({ rating = 0 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rating ${rating} dari 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            "h-4 w-4",
            star <= rating ? "fill-star text-star" : "fill-none text-border",
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function ProductReviewsSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Memuat ulasan produk">
      {[1, 2, 3].map((key) => (
        <div
          key={key}
          className="border-border bg-surface rounded-2xl border p-4 space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-24" />
          </div>
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-full" />
        </div>
      ))}
    </div>
  );
}

export function ProductReviewList({
  reviews = [],
  meta = { page: 1, totalPages: 1 },
  isLoading = false,
  isError = false,
  error,
  onRetry,
  onPageChange,
}) {
  if (isLoading) {
    return <ProductReviewsSkeleton />;
  }

  if (isError) {
    return (
      <Alert
        variant="error"
        title="Gagal memuat ulasan"
        action={
          onRetry && (
            <Button variant="secondary" size="sm" onClick={onRetry}>
              Coba lagi
            </Button>
          )
        }
      >
        {error?.response?.data?.message ||
          error?.message ||
          "Terjadi kesalahan saat memuat ulasan produk."}
      </Alert>
    );
  }

  if (!reviews || reviews.length === 0) {
    return (
      <div className="border-border bg-canvas/50 rounded-2xl border p-6 text-center space-y-2">
        <MessageSquare
          className="mx-auto h-6 w-6 text-ink-muted"
          aria-hidden="true"
        />
        <p className="text-body-sm text-ink-muted">Belum ada ulasan.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {reviews.map((review) => {
          const buyerName = review.buyer?.nama || review.buyer?.name || "Pembeli";
          return (
            <article
              key={review.id}
              className="border-border bg-surface rounded-2xl border p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-body-sm font-semibold text-ink">{buyerName}</p>
                <time className="text-caption text-ink-muted tabular">
                  {formatDate(review.tanggal)}
                </time>
              </div>

              <ReviewStarsRow rating={review.rating} />

              <p className="text-body-sm text-ink-soft leading-relaxed whitespace-pre-line">
                {review.komentar}
              </p>
            </article>
          );
        })}
      </div>

      {meta.totalPages > 1 && onPageChange && (
        <Pagination
          page={meta.page || 1}
          totalPages={meta.totalPages}
          onChange={onPageChange}
          className="pt-2"
        />
      )}
    </div>
  );
}
