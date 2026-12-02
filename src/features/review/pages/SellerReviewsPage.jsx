import { useSearchParams } from "react-router";
import { SellerReviewSummaryCard } from "../components/SellerReviewSummaryCard";
import { SellerReviewList } from "../components/SellerReviewList";
import { useSellerReviews } from "../hooks/useSellerReviews";

const PAGE_LIMIT = 10;

export default function SellerReviewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = Number(searchParams.get("page") || "1");
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const { data, isLoading, isError, error, refetch } = useSellerReviews({
    page,
    limit: PAGE_LIMIT,
  });

  const handlePageChange = (nextPage) => {
    const nextParams = new URLSearchParams();
    if (nextPage > 1) {
      nextParams.set("page", String(nextPage));
    }
    setSearchParams(nextParams);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-h3 font-semibold text-ink sm:text-h2">Ulasan Produk</h1>
        <p className="text-body-sm text-ink-soft">
          Pantau penilaian dan masukan dari pembeli untuk seluruh produk kebun Anda.
        </p>
      </div>

      <SellerReviewSummaryCard summary={data?.summary} isLoading={isLoading} />

      <SellerReviewList
        reviews={data?.reviews}
        meta={data?.meta}
        isLoading={isLoading}
        isError={isError}
        error={error}
        onRetry={refetch}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
