import { useState } from "react";
import { useNavigate } from "react-router";
import { getProductDetailPath, ROUTES } from "../../../constants/routes";
import { useAuth } from "../../auth";
import { useAddToCart } from "../../cart";
import { useProducts } from "../../marketplace";
import {
  CategoryShowcase,
  FinalCtaBanner,
  FreshGuaranteeBento,
  LandingHero,
  PartnerFarmerBand,
  SplitFaqSection,
  TestimonialCarousel,
  TodayHarvestSection,
  ValueMetricsStrip,
} from "../components";

export default function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [activeCategory, setActiveCategory] = useState("");

  const { data, isLoading, isError, refetch } = useProducts({
    category: activeCategory,
    page: 1,
    limit: 4,
  });

  const addToCartMutation = useAddToCart();

  const products = data?.data || [];
  const totalCount = data?.meta?.total || 0;

  const handleProductClick = (productId) => {
    navigate(getProductDetailPath(productId));
  };

  const handleQuickAdd = (product) => {
    if (!product?.isAvailable || addToCartMutation.isPending) return;

    if (!isAuthenticated) {
      navigate(
        `${ROUTES.LOGIN}?redirect=${encodeURIComponent(getProductDetailPath(product.id))}`,
      );
      return;
    }

    addToCartMutation.mutate({ productId: product.id, quantity: 1 });
  };

  return (
    <div className="bg-surface">
      <LandingHero />
      <ValueMetricsStrip />
      <CategoryShowcase />
      <TodayHarvestSection
        products={products}
        totalCount={totalCount}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        onProductClick={handleProductClick}
        onQuickAdd={handleQuickAdd}
        addingProductId={
          addToCartMutation.isPending
            ? addToCartMutation.variables?.productId
            : null
        }
      />
      <FreshGuaranteeBento />
      <PartnerFarmerBand />
      <TestimonialCarousel />
      <SplitFaqSection />
      <FinalCtaBanner />
    </div>
  );
}
