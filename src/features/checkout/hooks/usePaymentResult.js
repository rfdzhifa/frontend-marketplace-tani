import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBuyerOrderDetail, getBuyerOrders } from "../api/checkout.api";
import { CART_QUERY_KEY } from "../../cart";
import {
  BUYER_ORDERS_QUERY_KEY,
  BUYER_ORDER_DETAIL_QUERY_KEY,
} from "../../orders";
import { ORDER_STATUS } from "../../../constants/orderStatus";

const POLL_INTERVAL_MS = 4000;
const MAX_AUTO_POLLS = 15;

/**
 * Fetch actual order status(es) from backend for payment result verification.
 * @param {Object} params
 * @param {number[]} params.orderIds
 * @param {string} [params.midtransOrderId]
 */
export function usePaymentResult({ orderIds = [], midtransOrderId } = {}) {
  const queryClient = useQueryClient();
  const [pollCount, setPollCount] = useState(0);
  const hasSyncedSettledRef = useRef(false);
  const normalizedIds = orderIds.filter((id) => Number.isInteger(Number(id)) && Number(id) > 0);

  const query = useQuery({
    queryKey: ["checkout-result", normalizedIds.join(","), midtransOrderId || ""],
    queryFn: async () => {
      if (normalizedIds.length > 0) {
        const responses = await Promise.all(
          normalizedIds.map((id) => getBuyerOrderDetail(id)),
        );
        return responses.map((res) => res.data).filter(Boolean);
      }

      const listResponse = await getBuyerOrders({ page: 1, limit: 20 });
      const orders = Array.isArray(listResponse.data)
        ? listResponse.data
        : listResponse.data?.orders || [];

      if (midtransOrderId) {
        const matched = orders.filter(
          (order) => order.payment?.midtransOrderId === midtransOrderId,
        );
        if (matched.length > 0) {
          return matched;
        }
      }

      return orders.slice(0, 1);
    },
    refetchInterval: (queryState) => {
      const orders = queryState.state.data;
      if (!Array.isArray(orders) || orders.length === 0) {
        return false;
      }
      const hasPending = orders.some(
        (order) => order.status === ORDER_STATUS.MENUNGGU_PEMBAYARAN,
      );
      if (!hasPending || pollCount >= MAX_AUTO_POLLS) {
        return false;
      }
      return POLL_INTERVAL_MS;
    },
    retry: 1,
  });

  useEffect(() => {
    const orders = query.data;
    if (!Array.isArray(orders) || orders.length === 0) {
      return;
    }

    const hasPending = orders.some(
      (order) => order.status === ORDER_STATUS.MENUNGGU_PEMBAYARAN,
    );

    if (hasPending) {
      hasSyncedSettledRef.current = false;
      if (!query.isFetching && pollCount < MAX_AUTO_POLLS) {
        const timer = setTimeout(() => {
          setPollCount((prev) => prev + 1);
        }, POLL_INTERVAL_MS);
        return () => clearTimeout(timer);
      }
      return;
    }

    if (!hasSyncedSettledRef.current) {
      hasSyncedSettledRef.current = true;
      queryClient.invalidateQueries({ queryKey: [BUYER_ORDERS_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [BUYER_ORDER_DETAIL_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [CART_QUERY_KEY] });
    }
  }, [query.data, query.isFetching, pollCount, queryClient]);

  const handleManualRefresh = () => {
    setPollCount(0);
    return query.refetch();
  };

  return {
    ...query,
    isAutoPolling:
      Array.isArray(query.data) &&
      query.data.some((order) => order.status === ORDER_STATUS.MENUNGGU_PEMBAYARAN) &&
      pollCount < MAX_AUTO_POLLS,
    refreshStatus: handleManualRefresh,
  };
}
