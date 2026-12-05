import { useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  CreditCard,
  Package,
  PackageCheck,
  Phone,
  Truck,
  User,
} from "lucide-react";
import { useSellerOrderDetail } from "../hooks/useSellerOrderDetail";
import { useProcessSellerOrder } from "../hooks/useProcessSellerOrder";
import { useShipSellerOrder } from "../hooks/useShipSellerOrder";
import { SellerOrderActionDialog } from "../components/SellerOrderActionDialog";
import { Alert } from "../../../components/atoms/Alert";
import { Button } from "../../../components/atoms/Button";
import { ImageWithFallback } from "../../../components/atoms/ImageWithFallback";
import { Skeleton } from "../../../components/atoms/Skeleton";
import { ORDER_STATUS } from "../../../constants/orderStatus";
import { ROUTES } from "../../../constants/routes";
import { formatDateTime } from "../../../utils/formatDate";
import { resolveOrderAddress, ShippingAddressBlock } from "../../address";
import { formatRupiah } from "../../marketplace";
import { OrderStatusBadge, OrderStatusTimeline } from "../../orders";

function SellerOrderDetailSkeleton() {
  return (
    <div
      className="space-y-6"
      aria-busy="true"
      aria-label="Memuat detail pesanan"
    >
      <Skeleton className="h-8 w-64" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <Skeleton className="h-44 w-full rounded-2xl" />
          <Skeleton className="h-56 w-full rounded-2xl" />
        </div>
        <div className="lg:col-span-4">
          <Skeleton className="h-72 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export default function SellerOrderDetailPage() {
  const { orderId } = useParams();
  const [pendingAction, setPendingAction] = useState(null);

  const {
    data: order,
    isLoading,
    isError,
    error,
    refetch,
  } = useSellerOrderDetail(orderId);
  const processMutation = useProcessSellerOrder();
  const shipMutation = useShipSellerOrder();

  const isNotFound = error?.response?.status === 404;
  const canProcess = order?.status === ORDER_STATUS.DIBAYAR;
  const canShip = order?.status === ORDER_STATUS.DIPROSES;
  const isActionPending = processMutation.isPending || shipMutation.isPending;
  const recipientPhone = resolveOrderAddress(order)?.phone;

  const handleConfirmAction = async () => {
    if (!order || !pendingAction) return;

    try {
      if (pendingAction === "process") {
        await processMutation.mutateAsync(order.id);
      } else if (pendingAction === "ship") {
        await shipMutation.mutateAsync(order.id);
      }
      setPendingAction(null);
    } catch {
      // Error toast handled in mutation hook
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-body-sm flex flex-wrap items-center gap-2">
        <Link
          to={ROUTES.SELLER_ORDERS}
          className="text-ink-soft hover:text-ink focus-visible:ring-primary-600 inline-flex items-center gap-2 font-medium focus-visible:rounded-sm focus-visible:ring-2 focus-visible:outline-none"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Pesanan Masuk</span>
        </Link>
        {order?.nomorOrder && (
          <>
            <span className="text-ink-muted">/</span>
            <span className="text-ink tabular font-semibold">
              {order.nomorOrder}
            </span>
          </>
        )}
      </div>

      {isLoading && <SellerOrderDetailSkeleton />}

      {!isLoading && isError && isNotFound && (
        <div className="border-border bg-surface mx-auto max-w-lg space-y-4 rounded-2xl border p-8 text-center">
          <h1 className="text-h3 text-ink font-semibold">
            Pesanan tidak ditemukan
          </h1>
          <p className="text-body-sm text-ink-soft">
            Pesanan yang Anda cari tidak tersedia atau bukan milik toko Anda.
          </p>
          <div>
            <Link to={ROUTES.SELLER_ORDERS}>
              <Button variant="primary">Kembali ke Daftar Pesanan</Button>
            </Link>
          </div>
        </div>
      )}

      {!isLoading && isError && !isNotFound && (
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
            "Terjadi kesalahan saat memuat detail pesanan."}
        </Alert>
      )}

      {!isLoading && !isError && order && (
        <div className="space-y-6">
          {/* Header & Primary Seller Action */}
          <div className="border-border bg-surface flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-h3 text-ink tabular sm:text-h2 font-semibold">
                  {order.nomorOrder}
                </h1>
                <OrderStatusBadge status={order.status} />
              </div>
              <p className="text-caption text-ink-muted tabular">
                Dipesan pada {formatDateTime(order.tanggalOrder)}
              </p>
            </div>

            {canProcess && (
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={() => setPendingAction("process")}
              >
                <PackageCheck className="h-4 w-4" aria-hidden="true" />
                <span>Proses Pesanan</span>
              </Button>
            )}

            {canShip && (
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={() => setPendingAction("ship")}
              >
                <Truck className="h-4 w-4" aria-hidden="true" />
                <span>Kirim Pesanan</span>
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left column: Items, Buyer/Recipient, Payment */}
            <div className="space-y-6 lg:col-span-8">
              <section className="border-border bg-surface space-y-4 rounded-2xl border p-5 sm:p-6">
                <div className="border-border flex items-center gap-2 border-b pb-3">
                  <Package
                    className="text-primary-600 h-4 w-4"
                    aria-hidden="true"
                  />
                  <h2 className="text-h4 text-ink font-semibold">
                    Daftar Produk (
                    {order.itemsCount || order.items?.length || 0})
                  </h2>
                </div>

                <div className="divide-border divide-y">
                  {(order.items || []).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0"
                    >
                      <div className="border-border bg-media-bg h-16 w-16 shrink-0 overflow-hidden rounded-xl border">
                        <ImageWithFallback
                          src={item.gambarUrl}
                          alt={item.nama || "Produk"}
                          aspectRatio={1}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="text-body-sm text-ink line-clamp-2 font-semibold">
                          {item.nama || "Produk"}
                        </p>
                        <p className="text-caption text-ink-muted tabular">
                          {item.jumlah} {item.satuan || "unit"} ×{" "}
                          {formatRupiah(item.hargaSatuan)}
                        </p>
                      </div>
                      <p className="text-body-sm text-ink tabular shrink-0 font-semibold">
                        {formatRupiah(item.subtotal)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-border text-body-sm space-y-2 border-t pt-4">
                  <div className="text-ink-soft flex items-center justify-between">
                    <span>Subtotal Produk</span>
                    <span className="tabular text-ink font-medium">
                      {formatRupiah(order.itemsSubtotal)}
                    </span>
                  </div>
                  <div className="text-ink-soft flex items-center justify-between">
                    <span>Ongkos Kirim</span>
                    <span className="tabular text-ink font-medium">
                      {formatRupiah(order.ongkir)}
                    </span>
                  </div>
                  <div className="border-border flex items-baseline justify-between border-t pt-3">
                    <span className="text-body text-ink font-semibold">
                      Total Pesanan
                    </span>
                    <span className="text-h3 text-primary-600 tabular font-bold">
                      {formatRupiah(order.totalHarga)}
                    </span>
                  </div>
                </div>
              </section>

              {/* Buyer & Payment Info */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <section className="border-border bg-surface space-y-3 rounded-2xl border p-5">
                  <div className="text-h4 text-ink flex items-center gap-2 font-semibold">
                    <User
                      className="text-primary-600 h-4 w-4"
                      aria-hidden="true"
                    />
                    <h2>Info Pembeli & Penerima</h2>
                  </div>
                  <div className="text-body-sm space-y-2">
                    <div>
                      <p className="text-caption text-ink-muted">
                        Nama Penerima
                      </p>
                      <p className="text-ink font-medium">
                        {order.namaPenerima}
                      </p>
                    </div>
                    {order.buyer?.nama && (
                      <div>
                        <p className="text-caption text-ink-muted">
                          Akun Pembeli
                        </p>
                        <p className="text-ink-soft">{order.buyer.nama}</p>
                      </div>
                    )}
                    {recipientPhone && (
                      <div className="text-caption text-ink-soft tabular flex items-center gap-1.5">
                        <Phone
                          className="text-ink-muted h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{recipientPhone}</span>
                      </div>
                    )}
                    <div>
                      <p className="text-caption text-ink-muted">
                        Alamat Pengiriman
                      </p>
                      <ShippingAddressBlock order={order} />
                    </div>
                    <div>
                      <p className="text-caption text-ink-muted">
                        Catatan Pembeli
                      </p>
                      <p className="text-ink-soft">
                        {order.catatan || "Tidak ada catatan."}
                      </p>
                    </div>
                  </div>
                </section>

                <section className="border-border bg-surface space-y-3 rounded-2xl border p-5">
                  <div className="text-h4 text-ink flex items-center gap-2 font-semibold">
                    <CreditCard
                      className="text-primary-600 h-4 w-4"
                      aria-hidden="true"
                    />
                    <h2>Info Pembayaran</h2>
                  </div>
                  {order.payment ? (
                    <div className="text-body-sm space-y-2">
                      <div>
                        <p className="text-caption text-ink-muted">
                          Status Pembayaran
                        </p>
                        <p className="text-ink font-medium">
                          {order.payment.status}
                        </p>
                      </div>
                      <div>
                        <p className="text-caption text-ink-muted">Metode</p>
                        <p className="text-ink-soft">
                          {order.payment.metodePembayaran || "Midtrans Snap"}
                        </p>
                      </div>
                      {order.payment.midtransOrderId && (
                        <div>
                          <p className="text-caption text-ink-muted">
                            ID Transaksi Midtrans
                          </p>
                          <p className="text-caption text-ink-soft tabular break-all">
                            {order.payment.midtransOrderId}
                          </p>
                        </div>
                      )}
                      {order.payment.paidAt && (
                        <div>
                          <p className="text-caption text-ink-muted">
                            Waktu Bayar
                          </p>
                          <p className="text-ink-soft tabular">
                            {formatDateTime(order.payment.paidAt)}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-body-sm text-ink-muted">
                      Data pembayaran belum tersedia.
                    </p>
                  )}
                </section>
              </div>
            </div>

            {/* Right column: Status History */}
            <aside className="border-border bg-surface space-y-4 rounded-2xl border p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-4">
              <h2 className="text-h4 text-ink border-border border-b pb-3 font-semibold">
                Riwayat Status
              </h2>
              <OrderStatusTimeline statusHistory={order.statusHistory} />
            </aside>
          </div>

          <SellerOrderActionDialog
            isOpen={Boolean(pendingAction)}
            actionType={pendingAction}
            orderNumber={order.nomorOrder}
            onClose={() => setPendingAction(null)}
            onConfirm={handleConfirmAction}
            isPending={isActionPending}
          />
        </div>
      )}
    </div>
  );
}
