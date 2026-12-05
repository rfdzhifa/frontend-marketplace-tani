import { useState } from "react";
import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";
import {
  ArrowUpRight,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Sprout,
  User,
  X,
} from "lucide-react";
import { Button } from "../../atoms/Button";
import { useAuth } from "../../../features/auth";
import { CartNavLink } from "../../../features/cart";
import { NotificationBell } from "../../../features/notifications";
import { ROLES } from "../../../constants/roles";
import { ROUTES } from "../../../constants/routes";

const LANDING_NAV_LINKS = [
  { label: "Beranda", href: "/#beranda" },
  { label: "Produk", href: "/#produk" },
  { label: "Cara Kerja", href: "/#cara-kerja" },
  { label: "Mitra Petani", href: "/#mitra-petani" },
  { label: "FAQ", href: "/#faq" },
];

const FOOTER_COLUMNS = [
  {
    heading: "Platform",
    links: [
      { label: "Produk Panen Pagi", to: ROUTES.MARKETPLACE },
      { label: "Kategori Komoditas", href: "/#kategori" },
      { label: "Program Mitra Petani", to: `${ROUTES.REGISTER}?role=SELLER` },
      { label: "Paket Hemat Mingguan", to: ROUTES.MARKETPLACE },
    ],
  },
  {
    heading: "Bantuan",
    links: [
      { label: "Cara Pemesanan", href: "/#cara-kerja" },
      { label: "Pengiriman & Garansi Segar", href: "/#cara-kerja" },
      { label: "Pusat Bantuan FAQ", href: "/#faq" },
      { label: "Hubungi Tim Tuai", href: "mailto:halo@tuai.id", external: true },
    ],
  },
  {
    heading: "Kemitraan & Legal",
    links: [
      { label: "Standar Kebun Mitra", href: "/#mitra-petani" },
      { label: "Ketentuan Layanan", href: "/#faq" },
      { label: "Kebijakan Privasi", href: "/#faq" },
    ],
  },
];

function HeaderSearchBar({ defaultValue = "", onSubmitSearch }) {
  const [query, setQuery] = useState(defaultValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitSearch(query.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="mx-6 hidden max-w-md flex-1 md:flex"
    >
      <div className="relative flex w-full items-center">
        <Search
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-ink-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari sayur, buah, atau beras organik..."
          aria-label="Cari produk di Tuai"
          className="h-10 w-full rounded-full border border-border bg-canvas pr-20 pl-10 text-body-sm text-ink placeholder:text-ink-muted transition-colors focus-visible:border-primary-600 focus-visible:bg-surface focus-visible:ring-2 focus-visible:ring-primary-100 focus-visible:outline-none"
        />
        <button
          type="submit"
          className="absolute right-1.5 cursor-pointer rounded-full bg-primary-600 px-3.5 py-1 text-caption font-semibold text-white transition-colors hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-1 focus-visible:outline-none"
        >
          Cari
        </button>
      </div>
    </form>
  );
}

export function MainLayout() {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const urlSearch = searchParams.get("search") || "";
  const isLandingPage = location.pathname === ROUTES.HOME;

  const handleHeaderSearch = (keyword) => {
    if (keyword) {
      navigate(`${ROUTES.MARKETPLACE}?search=${encodeURIComponent(keyword)}`);
    } else {
      navigate(ROUTES.MARKETPLACE);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      {/* Adaptive Floating Pill Header */}
      <header className="sticky top-0 z-30 px-4 pt-3 pb-2 sm:px-6">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-3 rounded-full border border-tuai-border/90 bg-surface/90 px-4 shadow-tuai-card backdrop-blur-md sm:h-16 sm:px-6">
          <Link
            to={ROUTES.HOME}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full pr-2 text-tuai-text-primary focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-tuai-forest text-tuai-lime">
              <Sprout className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-h4 font-semibold tracking-tight text-tuai-text-primary">
              Tuai
            </span>
          </Link>

          {/* Center Navigation: Landing section links on /, Search bar elsewhere */}
          {isLandingPage ? (
            <nav
              aria-label="Navigasi bagian beranda"
              className="hidden items-center gap-6 lg:flex"
            >
              {LANDING_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-body-sm font-medium text-tuai-text-secondary transition-colors hover:text-tuai-text-primary focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          ) : (
            <HeaderSearchBar
              key={urlSearch}
              defaultValue={urlSearch}
              onSubmitSearch={handleHeaderSearch}
            />
          )}

          <nav
            aria-label="Navigasi utama"
            className="flex shrink-0 items-center gap-2 sm:gap-3"
          >
            {isAuthenticated ? (
              <>
                {user?.role === ROLES.BUYER && (
                  <>
                    <Link
                      to={ROUTES.ORDERS}
                      aria-label="Pesanan Saya"
                      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-body-sm font-medium text-ink transition-colors hover:bg-canvas focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none sm:px-3.5"
                    >
                      <ClipboardList
                        className="h-4 w-4 shrink-0 text-primary-600"
                        aria-hidden="true"
                      />
                      <span className="hidden sm:inline">Pesanan Saya</span>
                    </Link>
                    <CartNavLink />
                  </>
                )}
                {user?.role === ROLES.SELLER && (
                  <Link
                    to={ROUTES.SELLER_DASHBOARD}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 text-body-sm font-medium text-ink-soft transition-colors hover:bg-canvas hover:text-ink focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none"
                  >
                    <LayoutDashboard
                      className="h-4 w-4 text-primary-600"
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">Dashboard Petani</span>
                  </Link>
                )}
                <NotificationBell />
                <Link
                  to={ROUTES.PROFILE}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 text-body-sm font-medium text-ink transition-colors hover:bg-canvas focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none"
                >
                  <User
                    className="h-4 w-4 text-primary-600"
                    aria-hidden="true"
                  />
                  <span className="max-w-[110px] truncate sm:max-w-[140px]">
                    {user?.name || "Profil"}
                  </span>
                </Link>
                <Button variant="ghost" size="sm" onClick={logout}>
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Keluar</span>
                </Button>
              </>
            ) : isLandingPage ? (
              <>
                <Link
                  to={ROUTES.LOGIN}
                  className="hidden rounded-full px-3 py-2 text-body-sm font-medium text-tuai-text-secondary transition-colors hover:text-tuai-text-primary focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none sm:inline-flex"
                >
                  Masuk
                </Link>
                <Link
                  to={ROUTES.MARKETPLACE}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-tuai-ink px-4 text-body-sm font-semibold text-white transition-colors hover:bg-tuai-forest focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <span>Belanja Sekarang</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </>
            ) : (
              <>
                <Link to={ROUTES.LOGIN}>
                  <Button variant="secondary" size="sm">
                    Masuk
                  </Button>
                </Link>
                <Link to={ROUTES.REGISTER}>
                  <Button variant="primary" size="sm">
                    Daftar
                  </Button>
                </Link>
              </>
            )}

            {isLandingPage && (
              <button
                type="button"
                aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-tuai-border text-tuai-text-primary transition-colors hover:bg-tuai-subtle focus-visible:ring-2 focus-visible:ring-tuai-forest focus-visible:outline-none lg:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}
          </nav>
        </div>

        {/* Mobile Landing Navigation Drawer */}
        {isLandingPage && mobileMenuOpen && (
          <div className="mx-auto mt-2 max-w-[1200px] rounded-2xl border border-tuai-border bg-surface p-4 shadow-tuai-hover lg:hidden">
            <nav
              aria-label="Navigasi mobile beranda"
              className="flex flex-col gap-1"
            >
              {LANDING_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-body-sm font-medium text-tuai-text-secondary transition-colors hover:bg-tuai-subtle hover:text-tuai-text-primary"
                >
                  {item.label}
                </a>
              ))}
              {!isAuthenticated && (
                <Link
                  to={ROUTES.LOGIN}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-1 rounded-xl border border-tuai-border px-3 py-2.5 text-center text-body-sm font-semibold text-tuai-text-primary transition-colors hover:bg-tuai-subtle sm:hidden"
                >
                  Masuk Akun
                </Link>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Tuai Dark Forest Footer */}
      <footer className="mt-16 bg-tuai-dark-band pt-14 pb-8 text-tuai-on-dark">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="space-y-4 md:col-span-5">
              <Link
                to={ROUTES.HOME}
                className="inline-flex items-center gap-2.5 text-white focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-tuai-lime focus-visible:outline-none"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-tuai-lime text-tuai-ink">
                  <Sprout className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-display text-h3 font-semibold tracking-tight">
                  Tuai
                </span>
              </Link>
              <p className="max-w-sm text-body-sm leading-relaxed text-tuai-on-dark-muted">
                Hasil tuai pagi, sampai hari ini. Marketplace produk tani segar
                langsung dari petani lokal Indonesia.
              </p>
              <p className="text-caption font-medium text-tuai-lime">
                Bandung Utara, Jawa Barat · halo@tuai.id
              </p>
            </div>

            {/* 3 Link Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading} className="space-y-3.5">
                  <h3 className="text-body-sm font-semibold text-white">
                    {col.heading}
                  </h3>
                  <ul className="space-y-2.5 text-body-sm text-tuai-on-dark-muted">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        {link.to ? (
                          <Link
                            to={link.to}
                            className="transition-colors hover:text-tuai-lime"
                          >
                            {link.label}
                          </Link>
                        ) : (
                          <a
                            href={link.href}
                            className="transition-colors hover:text-tuai-lime"
                          >
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Subtle Giant Watermark */}
          <div
            aria-hidden="true"
            className="mt-12 select-none overflow-hidden text-center font-display text-[88px] leading-none font-semibold tracking-tight text-white/[0.04] sm:text-[136px]"
          >
            Tuai
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-caption text-tuai-on-dark-muted sm:flex-row">
            <p>© 2026 Tuai · Marketplace Tani Segar Indonesia</p>
            <p>Bandung Utara, Jawa Barat · halo@tuai.id</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
