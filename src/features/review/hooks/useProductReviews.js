import { useQuery } from "@tanstack/react-query";
import { getProductReviews } from "../api/review.api";

export const PRODUCT_REVIEWS_QUERY_KEY = "product-reviews";

export function useProductReviews(productId, { page = 1, limit = 10 } = {}) {
  return useQuery({
    queryKey: [PRODUCT_REVIEWS_QUERY_KEY, String(productId), { page, limit }],
    queryFn: async () => {
      const response = await getProductReviews(productId, { page, limit });
      const reviews = Array.isArray(response.data)
        ? response.data
        : response.data?.reviews || [];
      const meta = response.meta ||
        response.data?.meta || {
          page,
          limit,
          total: reviews.length,
          totalPages: 1,
        };
      return { reviews, meta };
    },
    enabled: Boolean(productId),
    staleTime: 30000,
  });
}
