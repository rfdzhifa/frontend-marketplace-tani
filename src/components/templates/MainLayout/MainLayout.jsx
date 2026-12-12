import { useEffect, useRef, useState } from "react";
import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";
import {
  ArrowUpRight,
  ChevronDown,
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
import { cn } from "../../../utils/cn";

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

function getAuthenticatedFooterColumns(role) {
  const accountLinks =
    role === ROLES.SELLER
      ? [
          { label: "Dashboard Petani", to: ROUTES.SELLER_DASHBOARD },
          { label: "Produk Kebun", to: ROUTES.SELLER_PRODUCTS },
          { label: "Profil Akun", to: ROUTES.PROFILE },
        ]
      : [
          { label: "Keranjang Belanja", to: ROUTES.CART },
          { label: "Pesanan Saya", to: ROUTES.ORDERS },
          { label: "Profil Akun", to: ROUTES.PROFILE },
        ];

  return [
    {
      heading: "Belanja",
      links: [
        { label: "Semua Produk", to: ROUTES.HOME },
        { label: "Sayuran Daun", to: `${ROUTES.HOME}?category=sayuran` },
        { label: "Buah Segar", to: `${ROUTES.HOME}?category=buah` },
        { label: "Beras Organik", to: `${ROUTES.HOME}?category=beras` },
      ],
    },
    {
      heading: "Akun & Pesanan",
      links: accountLinks,
    },
    {
      heading: "Bantuan",
      links: [
        { label: "Katalog Lengkap", to: ROUTES.MARKETPLACE },
        {
          label: "Hubungi Tim Tuai",
          href: "mailto:halo@tuai.id",
          external: true,
        },
      ],
    },
  ];
}

function UserAccountMenu({ user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const roleLabel = user?.role === ROLES.SELLER ? "Petani" : "Pembeli";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="Menu akun"
        className={cn(
          "inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-body-sm font-medium text-ink transition-colors hover:bg-canvas focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none",
          isOpen && "border-primary-600 bg-primary-50",
        )}
      >
        <User
          className="h-4 w-4 shrink-0 text-primary-600"
          aria-hidden="true"
        />
        <span className="hidden max-w-[120px] truncate sm:inline">
          {user?.name || "Akun"}
        </span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-ink-muted transition-transform",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Menu pengguna"
          className="absolute right-0 z-40 mt-2 w-56 rounded-2xl border border-border bg-surface p-1.5 shadow-tuai-hover"
        >
          <div className="border-b border-border px-3 py-2">
            <p className="truncate text-body-sm font-semibold text-ink">
              {user?.name || "Pengguna"}
            </p>
            <p className="text-caption text-ink-muted">{roleLabel}</p>
          </div>

          <div className="py-1">
            <Link
              to={ROUTES.PROFILE}
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-body-sm font-medium text-ink transition-colors hover:bg-canvas"
            >
              <User className="h-4 w-4 text-primary-600" aria-hidden="true" />
              <span>Profil Saya</span>
            </Link>

            {user?.role === ROLES.BUYER && (
              <Link
                to={ROUTES.ORDERS}
                role="menuitem"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-body-sm font-medium text-ink transition-colors hover:bg-canvas"
              >
                <ClipboardList
                  className="h-4 w-4 text-primary-600"
                  aria-hidden="true"
                />
                <span>Pesanan Saya</span>
              </Link>
            )}

            {user?.role === ROLES.SELLER && (
              <Link
                to={ROUTES.SELLER_DASHBOARD}
                role="menuitem"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-body-sm font-medium text-ink transition-colors hover:bg-canvas"
              >
                <LayoutDashboard
                  className="h-4 w-4 text-primary-600"
                  aria-hidden="true"
                />
                <span>Dashboard Petani</span>
              </Link>
            )}
          </div>

          <div className="border-t border-border pt-1">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setIsOpen(false);
                onLogout();
              }}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-body-sm font-medium text-danger transition-colors hover:bg-danger/5"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function HeaderSearchBar({ defaultValue = "", onSubmitSearch }) {
  const [query, setQuery] = useState(defaultValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitSearch(query.trim());
  };

  const handleClear = () => {
    setQuery("");
    onSubmitSearch("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="mx-4 hidden max-w-xl flex-1 md:flex"
    >
      <div className="relative flex w-full items-center">
        <button
          type="submit"
          aria-label="Cari produk"
          className="absolute left-3 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:text-primary-600 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
        </button>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari sayur, buah, atau beras organik..."
          aria-label="Cari produk di Tuai"
          className="h-10 w-full rounded-full border border-border bg-canvas/80 pr-9 pl-10 text-body-sm text-ink placeholder:text-gray-400 transition-colors focus-visible:border-primary-600 focus-visible:bg-surface focus-visible:ring-2 focus-visible:ring-primary-100 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Hapus kata kunci pencarian"
            className="absolute right-2.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-media-bg hover:text-ink focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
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
  const isGuestLandingPage =
    location.pathname === ROUTES.HOME && !isAuthenticated;
  const footerColumns = isAuthenticated
    ? getAuthenticatedFooterColumns(user?.role)
    : FOOTER_COLUMNS;

  const handleHeaderSearch = (keyword) => {
    const targetPath = isAuthenticated ? ROUTES.HOME : ROUTES.MARKETPLACE;
    if (keyword) {
      navigate(`${targetPath}?search=${encodeURIComponent(keyword)}`);
    } else {
      navigate(targetPath);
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

          {/* Center Navigation: Landing section links on guest /, Search bar elsewhere */}
          {isGuestLandingPage ? (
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
            className="flex shrink-0 items-center gap-2 sm:gap-2.5"
          >
            {isAuthenticated ? (
              <>
                {user?.role === ROLES.BUYER && <CartNavLink />}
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
                <UserAccountMenu user={user} onLogout={logout} />
              </>
            ) : isGuestLandingPage ? (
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

            {isGuestLandingPage && (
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
        {isGuestLandingPage && mobileMenuOpen && (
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
              {footerColumns.map((col) => (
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
