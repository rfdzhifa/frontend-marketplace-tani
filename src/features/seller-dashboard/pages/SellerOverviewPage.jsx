import { Link } from "react-router";
import {
  Clock,
  ExternalLink,
  Lightbulb,
  Package,
  Plus,
  ShoppingBag,
  Sprout,
  Star,
  Store,
  TrendingUp,
} from "lucide-react";
import { Alert } from "../../../components/atoms/Alert";
import { Button } from "../../../components/atoms/Button";
import { Skeleton } from "../../../components/atoms/Skeleton";
import { useAuth } from "../../auth";
import { formatRupiah } from "../../marketplace";
import { useSellerDashboardOverview } from "../hooks/useSellerDashboardOverview";
import { ROLE_LABELS, ROLES } from "../../../constants/roles";
import { ROUTES } from "../../../constants/routes";

const WEEKLY_HARVEST_TIPS = [
  "Perbarui jumlah stok setiap pagi sebelum jam 08.00 WIB agar pembeli memperoleh ketersediaan panen terbaru.",
  "Gunakan foto hasil panen dengan pencahayaan alami di atas latar bersih untuk meningkatkan kepercayaan pembeli.",
  "Cantumkan satuan berat yang jelas (kg, ikat, atau buah) serta deskripsi singkat waktu petik pada detail produk.",
];

function KpiSkeletonGrid() {
  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      aria-busy="true"
      aria-label="Memuat ringkasan dashboard"
    >
      {[1, 2, 3, 4].map((key) => (
        <div
          key={key}
          className="border-border bg-surface shadow-card space-y-3 rounded-2xl border p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-9 w-9 rounded-xl" />
          </div>
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-3.5 w-40" />
        </div>
      ))}
    </div>
  );
}

export default function SellerOverviewPage() {
  const { user } = useAuth();
  const {
    data: overview,
    isLoading,
    isError,
    error,
    refetch,
  } = useSellerDashboardOverview();

  const pendingOrdersCount = overview?.jumlahPesanan?.dibayar ?? 0;
  const totalOrdersCount = overview?.jumlahPesanan?.total ?? 0;
  const activeProductsCount = overview?.jumlahProduk ?? 0;
  const ratingValue = Number(overview?.rataRataRating || 0);

  const metrics = [
    {
      id: "sales",
      label: "Total Pendapatan",
      value: formatRupiah(overview?.totalPendapatan ?? 0),
      hint: "Pendapatan bersih (tanpa ongkir)",
      icon: TrendingUp,
      iconBg: "bg-harvest-lime-soft text-harvest-lime",
    },
    {
      id: "pending-orders",
      label: "Pesanan Menunggu Diproses",
      value: String(pendingOrdersCount),
      hint:
        pendingOrdersCount > 0
          ? `${totalOrdersCount} total pesanan masuk`
          : "Belum ada pesanan menunggu diproses",
      icon: Clock,
      iconBg: "bg-harvest-amber-soft text-harvest-amber-ink",
      to: ROUTES.SELLER_ORDERS,
    },
    {
      id: "active-products",
      label: "Produk Aktif Terdaftar",
      value: String(activeProductsCount),
      hint: "Kelola stok di menu Produk",
      icon: Package,
      iconBg: "bg-info-50 text-info-600",
    },
    {
      id: "rating",
      label: "Rating Rata-rata Kebun",
      value:
        ratingValue > 0 ? `★ ${ratingValue.toFixed(1)}` : "Belum ada rating",
      hint:
        ratingValue > 0
          ? "Berdasarkan ulasan pembeli"
          : "Menunggu ulasan pertama pembeli",
      icon: Star,
      iconBg: "bg-harvest-coral-soft text-harvest-coral",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting & Verification Banner */}
      <div className="bg-primary-800 shadow-card relative overflow-hidden rounded-2xl p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-8">
        <div
          className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative z-10 space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-h2 font-bold text-white">
              Halo, {user?.name || "Petani"}
            </h1>
            <span className="text-caption inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 font-semibold text-white backdrop-blur-xs">
              <span
                className="bg-primary-100 h-2 w-2 rounded-full"
                aria-hidden="true"
              />
              Mitra Petani Terverifikasi
            </span>
          </div>
          <p className="text-body-sm text-primary-100/90">
            Selamat datang di panel penjual PasarTani. Anda masuk sebagai{" "}
            <span className="font-semibold text-white">
              {ROLE_LABELS[user?.role] || ROLES.SELLER}
            </span>
            .
          </p>
        </div>

        <Link
          to={ROUTES.SELLER_PRODUCT_NEW}
          className="relative z-10 mt-4 inline-block shrink-0 sm:mt-0"
        >
          <Button
            variant="secondary"
            className="text-primary-800 hover:bg-primary-50 gap-2 border-transparent bg-white"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Tambah Produk Panen
          </Button>
        </Link>
      </div>

      {/* 4 KPI Summary Cards */}
      {isLoading && <KpiSkeletonGrid />}

      {!isLoading && isError && (
        <Alert
          variant="error"
          title="Gagal memuat ringkasan dashboard"
          action={
            <Button variant="secondary" size="sm" onClick={() => refetch()}>
              Coba lagi
            </Button>
          }
        >
          {error?.response?.data?.message ||
            error?.message ||
            "Terjadi kesalahan saat mengambil data ringkasan penjual."}
        </Alert>
      )}

      {!isLoading && !isError && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            const cardContent = (
              <div className="border-border bg-surface shadow-card hover:border-primary-600/40 h-full rounded-2xl border p-6 transition-all duration-200">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-caption text-ink-soft font-semibold">
                    {metric.label}
                  </p>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${metric.iconBg}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="text-h3 text-ink tabular mt-3 font-bold">
                  {metric.value}
                </p>
                <p className="text-caption text-ink-muted mt-1">
                  {metric.hint}
                </p>
              </div>
            );

            return metric.to ? (
              <Link
                key={metric.id}
                to={metric.to}
                className="focus-visible:ring-primary-600 block rounded-2xl focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {cardContent}
              </Link>
            ) : (
              <div key={metric.id}>{cardContent}</div>
            );
          })}
        </div>
      )}

      {/* Quick Actions Toolbar */}
      <div className="border-border bg-surface shadow-card rounded-2xl border p-6">
        <h2 className="text-h4 text-ink font-semibold">Tindakan Cepat</h2>
        <p className="text-body-sm text-ink-soft mt-1">
          Kelola produk panen, stok harian, dan profil usaha tani Anda dalam
          satu tempat.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link to={ROUTES.SELLER_PRODUCT_NEW}>
            <Button variant="primary" className="gap-2">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Tambah Produk Panen
            </Button>
          </Link>
          <Link to={ROUTES.SELLER_PRODUCTS}>
            <Button variant="secondary" className="gap-2">
              <Package className="h-4 w-4" aria-hidden="true" />
              Kelola Stok
            </Button>
          </Link>
          <Link to={ROUTES.SELLER_ORDERS}>
            <Button variant="secondary" className="gap-2">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Pesanan Masuk
            </Button>
          </Link>
          <Link to={ROUTES.SELLER_FARM_PROFILE}>
            <Button variant="secondary" className="gap-2">
              <Store className="h-4 w-4" aria-hidden="true" />
              Profil Kebun
            </Button>
          </Link>
          <Link to={ROUTES.HOME}>
            <Button variant="outline" className="gap-2">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Lihat Toko Publik
            </Button>
          </Link>
        </div>
      </div>

      {/* Weekly Harvest & Sales Tips Card */}
      <div className="border-primary-100 bg-primary-50/70 shadow-card rounded-2xl border p-6">
        <div className="flex items-center gap-2.5">
          <span className="bg-primary-600 flex h-9 w-9 items-center justify-center rounded-xl text-white">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-h4 text-ink font-semibold">
              Tips Panen &amp; Penjualan Minggu Ini
            </h2>
            <p className="text-caption text-primary-800">
              Panduan praktis untuk menjaga kepercayaan dan kesegaran produk
            </p>
          </div>
        </div>

        <ul className="mt-4 space-y-2.5">
          {WEEKLY_HARVEST_TIPS.map((tip, index) => (
            <li
              key={index}
              className="text-body-sm text-ink-soft flex items-start gap-2.5"
            >
              <Sprout
                className="text-primary-600 mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
