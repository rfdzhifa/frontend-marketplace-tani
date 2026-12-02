import { Link } from "react-router";
import { MessageSquare, Star } from "lucide-react";
import { Alert } from "../../../components/atoms/Alert";
import { Button } from "../../../components/atoms/Button";
import { ImageWithFallback } from "../../../components/atoms/ImageWithFallback";
import { Skeleton } from "../../../components/atoms/Skeleton";
import { Pagination } from "../../../components/molecules/Pagination";
import { getProductDetailPath } from "../../../constants/routes";
import { formatDate } from "../../../utils/formatDate";
import { cn } from "../../../utils/cn";

function SellerReviewsSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Memuat daftar ulasan">
      {[1, 2, 3].map((key) => (
        <div
          key={key}
          className="border-border bg-surface rounded-2xl border p-5 space-y-3"
        >
          <div className="flex items-center gap-3">
            <Skeleton aspectRatio={1} className="h-12 w-12 rounded-xl" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-3 w-32" />
            </div>
          </div>
          <Skeleton className="h-4 w-full" />
        </div>
      ))}
    </div>
  );
}

export function SellerReviewList({
  reviews = [],
  meta = { page: 1, totalPages: 1 },
  isLoading = false,
  isError = false,
  error,
  onRetry,
  onPageChange,
}) {
  if (isLoading) {
    return <SellerReviewsSkeleton />;
  }

  if (isError) {
    return (
      <Alert
        variant="error"
        title="Gagal memuat daftar ulasan"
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
      <div className="border-border bg-surface rounded-2xl border p-10 text-center space-y-3">
        <div className="bg-primary-50 text-primary-600 mx-auto flex h-12 w-12 items-center justify-center rounded-full">
          <MessageSquare className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-h4 font-semibold text-ink">Belum ada ulasan.</h2>
          <p className="text-body-sm text-ink-soft">
            Ulasan dari pembeli setelah pesanan selesai akan tampil di halaman ini.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {reviews.map((review) => {
          const productName = review.product?.nama || review.product?.name || "Produk";
          const productImage = review.product?.gambarUrl || review.product?.imageUrl;
          const buyerName = review.buyer?.nama || review.buyer?.name || "Pembeli";

          return (
            <article
              key={review.id}
              className="border-border bg-surface rounded-2xl border p-5 space-y-3"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-border border-b pb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-border bg-media-bg">
                    <ImageWithFallback
                      src={productImage}
                      alt={productName}
                      aspectRatio={1}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    {review.product?.id ? (
                      <Link
                        to={getProductDetailPath(review.product.id)}
                        className="text-body-sm font-semibold text-ink hover:text-primary-600 hover:underline line-clamp-1"
                      >
                        {productName}
                      </Link>
                    ) : (
                      <p className="text-body-sm font-semibold text-ink line-clamp-1">
                        {productName}
                      </p>
                    )}
                    <p className="text-caption text-ink-muted">
                      Oleh <span className="font-medium text-ink-soft">{buyerName}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-1">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`Rating ${review.rating} dari 5`}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          "h-4 w-4",
                          star <= review.rating
                            ? "fill-star text-star"
                            : "fill-none text-border",
                        )}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <time className="text-caption text-ink-muted tabular">
                    {formatDate(review.tanggal)}
                  </time>
                </div>
              </div>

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
