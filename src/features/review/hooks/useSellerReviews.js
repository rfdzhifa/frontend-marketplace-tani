import { useQuery } from "@tanstack/react-query";
import { getSellerReviews } from "../api/review.api";

export const SELLER_REVIEWS_QUERY_KEY = "seller-reviews";

export function useSellerReviews({ page = 1, limit = 10 } = {}) {
  return useQuery({
    queryKey: [SELLER_REVIEWS_QUERY_KEY, { page, limit }],
    queryFn: async () => {
      const response = await getSellerReviews({ page, limit });
      const summary = response.data?.summary || {
        averageRating: 0,
        totalReviews: 0,
      };
      const reviews = Array.isArray(response.data?.reviews)
        ? response.data.reviews
        : [];
      const meta = response.meta || {
        page,
        limit,
        total: reviews.length,
        totalPages: 1,
      };
      return { summary, reviews, meta };
    },
    staleTime: 20000,
  });
}
