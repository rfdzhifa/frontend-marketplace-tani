import { lazy, Suspense } from "react";
import { Link, Route, Routes } from "react-router";
import { AuthLayout } from "../components/templates/AuthLayout";
import { MainLayout } from "../components/templates/MainLayout";
import { SellerLayout } from "../components/templates/SellerLayout";
import { Button } from "../components/atoms/Button";
import { Spinner } from "../components/atoms/Spinner";
import { useAuth } from "../features/auth";
import { GuestRoute } from "./guards/GuestRoute";
import { ProtectedRoute } from "./guards/ProtectedRoute";
import { getRoleHomePath, ROLES } from "../constants/roles";
import { ROUTES } from "../constants/routes";

const LoginPage = lazy(() => import("../features/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("../features/auth/pages/RegisterPage"));
const VerifyOtpPage = lazy(
  () => import("../features/auth/pages/VerifyOtpPage"),
);
const ForgotPasswordPage = lazy(
  () => import("../features/auth/pages/ForgotPasswordPage"),
);
const ProfilePage = lazy(() => import("../features/auth/pages/ProfilePage"));
const LandingPage = lazy(
  () => import("../features/landing/pages/LandingPage"),
);
const MarketplacePage = lazy(
  () => import("../features/marketplace/pages/MarketplacePage"),
);
const ProductDetailPage = lazy(
  () => import("../features/marketplace/pages/ProductDetailPage"),
);
const FarmerProfilePage = lazy(
  () => import("../features/farmer-profile/pages/FarmerProfilePage"),
);
const CartPage = lazy(() => import("../features/cart/pages/CartPage"));
const CheckoutPage = lazy(
  () => import("../features/checkout/pages/CheckoutPage"),
);
const CheckoutResultPage = lazy(
  () => import("../features/checkout/pages/CheckoutResultPage"),
);
const OrdersPage = lazy(() => import("../features/orders/pages/OrdersPage"));
const OrderDetailPage = lazy(
  () => import("../features/orders/pages/OrderDetailPage"),
);
const ReviewFormPage = lazy(
  () => import("../features/review/pages/ReviewFormPage"),
);

// Seller Pages
const SellerOverviewPage = lazy(
  () => import("../features/seller-dashboard/pages/SellerOverviewPage"),
);
const SellerProductsPage = lazy(
  () => import("../features/seller-product/pages/SellerProductsPage"),
);
const SellerProductFormPage = lazy(
  () => import("../features/seller-product/pages/SellerProductFormPage"),
);
const SellerOrdersPage = lazy(
  () => import("../features/seller-orders/pages/SellerOrdersPage"),
);
const SellerOrderDetailPage = lazy(
  () => import("../features/seller-orders/pages/SellerOrderDetailPage"),
);
const SellerReviewsPage = lazy(
  () => import("../features/review/pages/SellerReviewsPage"),
);
const FarmProfilePage = lazy(
  () => import("../features/farmer-profile/pages/FarmProfilePage"),
);

function PageFallback() {
  return (
    <div className="flex min-h-[240px] items-center justify-center">
      <Spinner className="text-primary-600 h-5 w-5" />
    </div>
  );
}

function NotFoundPage() {
  const { isAuthenticated, user } = useAuth();
  const backPath = isAuthenticated ? getRoleHomePath(user?.role) : ROUTES.HOME;

  return (
    <div className="bg-canvas flex min-h-screen items-center justify-center px-4">
      <div className="border-border bg-surface w-full max-w-md rounded-md border p-8 text-center">
        <p className="text-caption text-primary-600 font-semibold">404</p>
        <h1 className="text-h3 text-ink mt-2 font-semibold">
          Halaman tidak ditemukan
        </h1>
        <p className="text-body-sm text-ink-soft mt-2">
          Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <div className="mt-6">
          <Link to={backPath}>
            <Button variant="primary">Kembali ke Beranda</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function ForbiddenPage() {
  const { user } = useAuth();
  const backPath = getRoleHomePath(user?.role);

  return (
    <div className="bg-canvas flex min-h-screen items-center justify-center px-4">
      <div className="border-border bg-surface w-full max-w-md rounded-md border p-8 text-center">
        <p className="text-caption text-danger font-semibold">403</p>
        <h1 className="text-h3 text-ink mt-2 font-semibold">Akses ditolak</h1>
        <p className="text-body-sm text-ink-soft mt-2">
          Anda tidak memiliki izin untuk mengakses halaman ini.
        </p>
        <div className="mt-6">
          <Link to={backPath}>
            <Button variant="primary">Kembali ke Beranda</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function HomeRoute() {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <PageFallback />;
  }

  return isAuthenticated ? <MarketplacePage /> : <LandingPage />;
}

export function AppRouter() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        {/* Public Marketplace Routes */}
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<HomeRoute />} />
          <Route path={ROUTES.MARKETPLACE} element={<MarketplacePage />} />
          <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetailPage />} />
          <Route path={ROUTES.FARMER_PROFILE} element={<FarmerProfilePage />} />

          {/* Buyer Routes */}
          <Route element={<ProtectedRoute role={ROLES.BUYER} />}>
            <Route path={ROUTES.CART} element={<CartPage />} />
            <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />
            <Route
              path={ROUTES.CHECKOUT_RESULT}
              element={<CheckoutResultPage />}
            />
            <Route
              path={ROUTES.CHECKOUT_RESULT_DETAIL}
              element={<CheckoutResultPage />}
            />
            <Route path={ROUTES.ORDERS} element={<OrdersPage />} />
            <Route path={ROUTES.ORDER_DETAIL} element={<OrderDetailPage />} />
            <Route path={ROUTES.ORDER_REVIEW} element={<ReviewFormPage />} />
          </Route>
        </Route>

        {/* Auth Routes (Guest Only) */}
        <Route element={<GuestRoute />}>
          <Route element={<AuthLayout />}>
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
            <Route path={ROUTES.VERIFY_OTP} element={<VerifyOtpPage />} />
            <Route
              path={ROUTES.FORGOT_PASSWORD}
              element={<ForgotPasswordPage />}
            />
          </Route>
        </Route>

        {/* Protected Routes (Authenticated Users) */}
        <Route element={<ProtectedRoute />}>
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          <Route path={ROUTES.FORBIDDEN} element={<ForbiddenPage />} />
        </Route>

        {/* Seller Routes */}
        <Route element={<ProtectedRoute role={ROLES.SELLER} />}>
          <Route element={<SellerLayout />}>
            <Route
              path={ROUTES.SELLER_DASHBOARD}
              element={<SellerOverviewPage />}
            />
            <Route
              path={ROUTES.SELLER_PRODUCTS}
              element={<SellerProductsPage />}
            />
            <Route
              path={ROUTES.SELLER_PRODUCT_NEW}
              element={<SellerProductFormPage />}
            />
            <Route
              path={ROUTES.SELLER_PRODUCT_EDIT}
              element={<SellerProductFormPage />}
            />
            <Route path={ROUTES.SELLER_ORDERS} element={<SellerOrdersPage />} />
            <Route
              path={ROUTES.SELLER_ORDER_DETAIL}
              element={<SellerOrderDetailPage />}
            />
            <Route
              path={ROUTES.SELLER_REVIEWS}
              element={<SellerReviewsPage />}
            />
            <Route
              path={ROUTES.SELLER_FARM_PROFILE}
              element={<FarmProfilePage />}
            />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
