import { useSearchParams } from "react-router";
import { ShoppingBag } from "lucide-react";
import { useSellerOrders } from "../hooks/useSellerOrders";
import { SellerOrdersTable } from "../components/SellerOrdersTable";
import { Alert } from "../../../components/atoms/Alert";
import { Button } from "../../../components/atoms/Button";
import { Skeleton } from "../../../components/atoms/Skeleton";
import { Pagination } from "../../../components/molecules/Pagination";
import { ORDER_STATUS } from "../../../constants/orderStatus";
import { OrderStatusTabs } from "../../orders";

const VALID_STATUSES = new Set(Object.values(ORDER_STATUS));
const PAGE_LIMIT = 10;

function SellerOrdersSkeleton() {
  return (
    <div
      className="space-y-3"
      aria-busy="true"
      aria-label="Memuat pesanan masuk"
    >
      {[1, 2, 3, 4].map((key) => (
        <Skeleton key={key} className="h-20 w-full rounded-2xl" />
      ))}
    </div>
  );
}

export default function SellerOrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawStatus = searchParams.get("status") || "";
  const status = VALID_STATUSES.has(rawStatus) ? rawStatus : "";

  const rawPage = Number(searchParams.get("page") || "1");
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const { data, isLoading, isError, error, refetch } = useSellerOrders({
    page,
    limit: PAGE_LIMIT,
    status: status || undefined,
  });

  const orders = data?.orders || [];
  const meta = data?.meta || { page, totalPages: 1, total: 0 };

  const handleStatusChange = (nextStatus) => {
    const nextParams = new URLSearchParams();
    if (nextStatus) {
      nextParams.set("status", nextStatus);
    }
    setSearchParams(nextParams);
  };

  const handlePageChange = (nextPage) => {
    const nextParams = new URLSearchParams();
    if (status) {
      nextParams.set("status", status);
    }
    if (nextPage > 1) {
      nextParams.set("page", String(nextPage));
    }
    setSearchParams(nextParams);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-h3 text-ink sm:text-h2 font-semibold">
          Pesanan Masuk
        </h1>
        <p className="text-body-sm text-ink-soft">
          Kelola pesanan pembeli, proses pengemasan, dan perbarui status
          pengiriman.
        </p>
      </div>

      <OrderStatusTabs activeStatus={status} onChange={handleStatusChange} />

      {isLoading && <SellerOrdersSkeleton />}

      {!isLoading && isError && (
        <Alert
          variant="error"
          title="Gagal memuat daftar pesanan"
          action={
            <Button variant="secondary" size="sm" onClick={() => refetch()}>
              Coba lagi
            </Button>
          }
        >
          {error?.response?.data?.message ||
            error?.message ||
            "Terjadi kesalahan saat memuat pesanan masuk."}
        </Alert>
      )}

      {!isLoading && !isError && orders.length === 0 && (
        <div className="border-border bg-surface space-y-4 rounded-2xl border p-10 text-center">
          <div className="bg-primary-50 text-primary-600 mx-auto flex h-14 w-14 items-center justify-center rounded-full">
            <ShoppingBag className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-h4 text-ink font-semibold">
              {status
                ? "Tidak ada pesanan dengan status ini"
                : "Belum ada pesanan masuk."}
            </h2>
            <p className="text-body-sm text-ink-soft mx-auto max-w-md">
              {status
                ? "Coba pilih filter status lain atau tampilkan semua pesanan masuk."
                : "Pesanan baru dari pembeli akan muncul di sini setelah mereka melakukan checkout."}
            </p>
          </div>
          {status && (
            <div>
              <Button
                variant="secondary"
                onClick={() => handleStatusChange("")}
              >
                Tampilkan Semua Pesanan
              </Button>
            </div>
          )}
        </div>
      )}

      {!isLoading && !isError && orders.length > 0 && (
        <div className="space-y-4">
          <SellerOrdersTable orders={orders} />
          <Pagination
            page={meta.page || page}
            totalPages={meta.totalPages || 1}
            onChange={handlePageChange}
            className="pt-2"
          />
        </div>
      )}
    </div>
  );
}
