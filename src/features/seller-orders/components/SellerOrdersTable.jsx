import { Link } from "react-router";
import { ChevronRight, MapPin } from "lucide-react";
import { Button } from "../../../components/atoms/Button";
import { getSellerOrderDetailPath } from "../../../constants/routes";
import { formatDate } from "../../../utils/formatDate";
import { formatShortDestination, resolveOrderAddress } from "../../address";
import { formatRupiah } from "../../marketplace";
import { OrderStatusBadge } from "../../orders";

export function SellerOrdersTable({ orders = [] }) {
  return (
    <>
      {/* Desktop Table (md+) */}
      <div className="border-border bg-surface hidden overflow-hidden rounded-2xl border md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-border bg-canvas text-caption text-ink-soft border-b font-semibold">
                <th className="px-5 py-3.5">No. Pesanan</th>
                <th className="px-5 py-3.5">Tanggal</th>
                <th className="px-5 py-3.5">Pembeli / Penerima</th>
                <th className="px-5 py-3.5">Produk</th>
                <th className="px-5 py-3.5 text-right">Total</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-border text-body-sm divide-y">
              {orders.map((order) => {
                const firstItem = order.items?.[0];
                const extraItems = Math.max(
                  0,
                  (order.items?.length || order.itemsCount || 1) - 1,
                );
                const buyerName =
                  order.namaPenerima || order.buyer?.nama || "-";
                const recipientPhone = resolveOrderAddress(order)?.phone;
                const shortDestination = formatShortDestination(order);

                return (
                  <tr
                    key={order.id}
                    className="hover:bg-primary-50/40 transition-colors"
                  >
                    <td className="text-ink tabular px-5 py-4 font-semibold whitespace-nowrap">
                      {order.nomorOrder}
                    </td>
                    <td className="text-ink-soft tabular px-5 py-4 whitespace-nowrap">
                      {formatDate(order.tanggalOrder)}
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-ink font-medium">{buyerName}</p>
                      {recipientPhone && (
                        <p className="text-caption text-ink-muted tabular">
                          {recipientPhone}
                        </p>
                      )}
                      {shortDestination && (
                        <p className="text-caption text-ink-soft mt-0.5 flex items-center gap-1">
                          <MapPin
                            className="text-ink-muted h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="line-clamp-1">{shortDestination}</span>
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-ink line-clamp-1">
                        {firstItem
                          ? firstItem.nama
                          : `${order.itemsCount} item`}
                      </p>
                      {extraItems > 0 && (
                        <p className="text-caption text-ink-muted">
                          +{extraItems} produk lainnya
                        </p>
                      )}
                    </td>
                    <td className="text-ink tabular px-5 py-4 text-right font-semibold whitespace-nowrap">
                      {formatRupiah(order.totalHarga)}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <Link to={getSellerOrderDetailPath(order.id)}>
                        <Button variant="secondary" size="sm">
                          <span>Detail</span>
                          <ChevronRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </Button>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card List (< md) */}
      <div className="space-y-3 md:hidden">
        {orders.map((order) => {
          const firstItem = order.items?.[0];
          const extraItems = Math.max(
            0,
            (order.items?.length || order.itemsCount || 1) - 1,
          );
          const buyerName = order.namaPenerima || order.buyer?.nama || "-";
          const shortDestination = formatShortDestination(order);

          return (
            <article
              key={order.id}
              className="border-border bg-surface space-y-3 rounded-2xl border p-4"
            >
              <div className="border-border flex flex-wrap items-center justify-between gap-2 border-b pb-2.5">
                <div>
                  <p className="text-body-sm text-ink tabular font-semibold">
                    {order.nomorOrder}
                  </p>
                  <p className="text-caption text-ink-muted tabular">
                    {formatDate(order.tanggalOrder)}
                  </p>
                </div>
                <OrderStatusBadge status={order.status} />
              </div>

              <div className="text-body-sm space-y-1">
                <p className="text-ink font-medium">Penerima: {buyerName}</p>
                {shortDestination && (
                  <p className="text-caption text-ink-soft flex items-center gap-1.5">
                    <MapPin
                      className="text-ink-muted h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{shortDestination}</span>
                  </p>
                )}
                <p className="text-ink-soft line-clamp-1">
                  {firstItem
                    ? firstItem.nama
                    : `${order.itemsCount} jenis produk`}
                  {extraItems > 0 && ` (+${extraItems} lainnya)`}
                </p>
              </div>

              <div className="border-border flex items-center justify-between border-t pt-3">
                <div>
                  <p className="text-caption text-ink-muted">Total Pesanan</p>
                  <p className="text-body text-primary-600 tabular font-bold">
                    {formatRupiah(order.totalHarga)}
                  </p>
                </div>
                <Link to={getSellerOrderDetailPath(order.id)}>
                  <Button variant="secondary" size="sm">
                    <span>Detail</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
