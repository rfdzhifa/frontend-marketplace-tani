import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submitReview } from "../api/review.api";
import { PRODUCT_REVIEWS_QUERY_KEY } from "./useProductReviews";
import { SELLER_REVIEWS_QUERY_KEY } from "./useSellerReviews";

export function useSubmitReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: submitReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["buyer-order-detail"] });
      queryClient.invalidateQueries({ queryKey: ["buyer-orders"] });
      queryClient.invalidateQueries({ queryKey: [PRODUCT_REVIEWS_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: ["product"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: [SELLER_REVIEWS_QUERY_KEY] });
    },
  });
}
