import { useMutation, useQueryClient } from "@tanstack/react-query";
import { checkoutOrders, createSnapToken } from "../api/checkout.api";
import { ADDRESSES_QUERY_KEY } from "../../address";
import { CART_QUERY_KEY } from "../../cart";
import { BUYER_ORDERS_QUERY_KEY } from "../../orders";

function buildCheckoutPayload(formData) {
  const catatan = formData.catatan?.trim();

  if (formData.addressMode === "saved") {
    return {
      addressId: formData.addressId,
      ...(catatan ? { catatan } : {}),
    };
  }

  const hasNoRtRw = Boolean(formData.hasNoRtRw);
  const saveAddress = Boolean(formData.saveAddress);
  const rt = hasNoRtRw ? "" : formData.rt?.trim() || "";
  const rw = hasNoRtRw ? "" : formData.rw?.trim() || "";

  return {
    namaPenerima: formData.namaPenerima?.trim(),
    ...(formData.noTelepon?.trim()
      ? { noTelepon: formData.noTelepon.trim() }
      : {}),
    ...(catatan ? { catatan } : {}),
    provinsi: formData.provinceName?.trim(),
    kabupatenKota: formData.regencyName?.trim(),
    kecamatan: formData.districtName?.trim(),
    kelurahan: formData.villageName?.trim(),
    ...(rt ? { rt } : {}),
    ...(rw ? { rw } : {}),
    kodePos: formData.postalCode?.trim(),
    alamatLengkap: formData.fullAddress?.trim(),
    saveAddress,
    ...(saveAddress && formData.addressLabel?.trim()
      ? { addressLabel: formData.addressLabel.trim() }
      : {}),
  };
}

export function useCheckout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData) => {
      const payload = buildCheckoutPayload(formData);

      const checkoutResponse = await checkoutOrders(payload);
      const checkoutData = checkoutResponse.data;

      const snapResponse = await createSnapToken(checkoutData.paymentId);
      const snapData = snapResponse.data;

      return {
        ...checkoutData,
        ...snapData,
        savedNewAddress: Boolean(
          formData.addressMode === "new" && formData.saveAddress,
        ),
        orderIds: (checkoutData.orders || []).map((order) => order.id),
      };
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [CART_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [BUYER_ORDERS_QUERY_KEY] });
      if (data?.savedNewAddress) {
        queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      }
    },
  });
}
