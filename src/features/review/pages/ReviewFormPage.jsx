import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { Alert } from "../../../components/atoms/Alert";
import { Button } from "../../../components/atoms/Button";
import { ImageWithFallback } from "../../../components/atoms/ImageWithFallback";
import { Label } from "../../../components/atoms/Label";
import { Skeleton } from "../../../components/atoms/Skeleton";
import { Textarea } from "../../../components/atoms/Textarea";
import { ORDER_STATUS } from "../../../constants/orderStatus";
import { getOrderDetailPath } from "../../../constants/routes";
import { formatRupiah } from "../../marketplace";
import { useBuyerOrderDetail } from "../../orders";
import { StarRatingInput } from "../components/StarRatingInput";
import { useSubmitReview } from "../hooks/useSubmitReview";
import { reviewSchema } from "../schemas/review.schema";

function isOrderItemReviewed(item) {
  return Boolean(
    item?.review || item?.isReviewed || item?.hasReview || item?.hasReviewed,
  );
}

function ReviewFormSkeleton() {
  return (
    <div className="mx-auto max-w-2xl space-y-6" aria-busy="true">
      <Skeleton className="h-6 w-48" />
      <div className="border-border bg-surface rounded-2xl border p-6 space-y-5">
        <div className="flex items-center gap-4">
          <Skeleton aspectRatio={1} className="h-16 w-16 rounded-xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
        <Skeleton className="h-11 w-64" />
        <Skeleton className="h-28 w-full rounded-xl" />
        <Skeleton className="h-11 w-40 rounded-full" />
      </div>
    </div>
  );
}

export default function ReviewFormPage() {
  const { orderId, productId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [alreadyReviewedError, setAlreadyReviewedError] = useState(false);

  const stateOrderItemId = location.state?.orderItemId;
  const stateProduct = location.state?.product;

  const {
    data: order,
    isLoading,
    isError,
    error,
    refetch,
  } = useBuyerOrderDetail(orderId);

  const submitMutation = useSubmitReview();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 0,
      komentar: "",
    },
  });

  const komentarValue =
    useWatch({
      control,
      name: "komentar",
      defaultValue: "",
    }) || "";
  const backToOrderPath = getOrderDetailPath(orderId);

  const matchedItem =
    (order?.items || []).find((item) => {
      if (stateOrderItemId && Number(item.id) === Number(stateOrderItemId)) {
        return true;
      }
      return Number(item.productId) === Number(productId);
    }) || null;

  const displayItem = matchedItem || stateProduct;
  const resolvedOrderItemId = matchedItem?.id || stateOrderItemId;

  const isOrderCompleted = order?.status === ORDER_STATUS.SELESAI;
  const isItemAlreadyReviewed =
    alreadyReviewedError || isOrderItemReviewed(matchedItem);
  const cannotReview =
    !isLoading &&
    !isError &&
    (!order || !matchedItem || !isOrderCompleted || isItemAlreadyReviewed);

  const onSubmit = async (values) => {
    if (!resolvedOrderItemId) {
      toast.error("Item pesanan tidak ditemukan.");
      return;
    }

    try {
      await submitMutation.mutateAsync({
        orderItemId: Number(resolvedOrderItemId),
        rating: values.rating,
        komentar: values.komentar,
      });
      toast.success("Ulasan berhasil dikirim");
      navigate(backToOrderPath, { replace: true });
    } catch (err) {
      const status = err?.response?.status;
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Gagal mengirim ulasan. Silakan coba lagi.";

      if (status === 409) {
        setAlreadyReviewedError(true);
      }
      toast.error(message);
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-2xl space-y-6">
        <Link
          to={backToOrderPath}
          className="text-body-sm text-ink-soft hover:text-ink focus-visible:ring-primary-600 inline-flex items-center gap-2 font-medium focus-visible:rounded-sm focus-visible:ring-2 focus-visible:outline-none"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Detail Pesanan</span>
        </Link>

        {isLoading && <ReviewFormSkeleton />}

        {!isLoading && isError && (
          <Alert
            variant="error"
            title="Gagal memuat detail pesanan"
            action={
              <Button variant="secondary" size="sm" onClick={() => refetch()}>
                Coba lagi
              </Button>
            }
          >
            {error?.response?.data?.message ||
              error?.message ||
              "Terjadi kesalahan saat memeriksa status pesanan."}
          </Alert>
        )}

        {cannotReview && (
          <div className="border-border bg-surface rounded-2xl border p-8 text-center space-y-4">
            <div className="bg-warning-50 text-warning-600 mx-auto flex h-12 w-12 items-center justify-center rounded-full">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-h3 font-semibold text-ink">
                Ulasan tidak dapat diberikan
              </h1>
              <p className="text-body-sm text-ink-soft">
                {isItemAlreadyReviewed
                  ? "Produk pada pesanan ini sudah pernah Anda ulas sebelumnya."
                  : "Ulasan hanya dapat diberikan setelah pesanan berstatus Selesai dan item produk valid."}
              </p>
            </div>
            <div className="pt-1">
              <Link to={backToOrderPath}>
                <Button variant="primary">Kembali ke Detail Pesanan</Button>
              </Link>
            </div>
          </div>
        )}

        {!isLoading && !isError && !cannotReview && displayItem && (
          <div className="border-border bg-surface rounded-2xl border p-5 sm:p-8 space-y-6">
            <div className="space-y-1">
              <h1 className="text-h3 font-semibold text-ink sm:text-h2">
                Beri Ulasan Produk
              </h1>
              <p className="text-body-sm text-ink-soft">
                Bagikan pengalaman Anda untuk membantu pembeli lain dan petani lokal.
              </p>
            </div>

            {/* Product Summary */}
            <div className="border-border bg-canvas/60 flex items-center gap-4 rounded-2xl border p-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-media-bg">
                <ImageWithFallback
                  src={displayItem.gambarUrl || displayItem.imageUrl}
                  alt={displayItem.nama || displayItem.name || "Produk"}
                  aspectRatio={1}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-body font-semibold text-ink line-clamp-1">
                  {displayItem.nama || displayItem.name || "Produk"}
                </p>
                <p className="text-caption text-ink-muted tabular">
                  {displayItem.jumlah || 1} {displayItem.satuan || "unit"} ×{" "}
                  {formatRupiah(displayItem.hargaSatuan || displayItem.price || 0)}
                </p>
                {order?.nomorOrder && (
                  <p className="text-caption text-ink-soft tabular">
                    Pesanan: {order.nomorOrder}
                  </p>
                )}
              </div>
            </div>

            {/* Review Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div className="space-y-2">
                <Label htmlFor="rating-input" required>
                  Rating Produk
                </Label>
                <Controller
                  name="rating"
                  control={control}
                  render={({ field }) => (
                    <StarRatingInput
                      id="rating-input"
                      value={field.value}
                      onChange={field.onChange}
                      disabled={submitMutation.isPending}
                      error={errors.rating?.message}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="komentar" required>
                    Komentar Ulasan
                  </Label>
                  <span className="text-caption text-ink-muted tabular">
                    {komentarValue.length}/1000
                  </span>
                </div>
                <Textarea
                  id="komentar"
                  rows={4}
                  className="rounded-xl"
                  placeholder="Ceritakan kesegaran produk, pengemasan, dan pengalaman belanja Anda..."
                  hasError={Boolean(errors.komentar)}
                  disabled={submitMutation.isPending}
                  {...register("komentar")}
                />
                {errors.komentar && (
                  <p role="alert" className="text-caption font-medium text-danger-600">
                    {errors.komentar.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <Link to={backToOrderPath} className="sm:w-auto">
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full sm:w-auto"
                    disabled={submitMutation.isPending}
                  >
                    Batal
                  </Button>
                </Link>
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={submitMutation.isPending}
                  className="w-full sm:w-auto"
                >
                  Kirim Ulasan
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
