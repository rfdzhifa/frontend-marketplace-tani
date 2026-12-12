import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createAddress,
  deleteAddress,
  getAddresses,
  setDefaultAddress,
  updateAddress,
} from "../api/address.api";

export const ADDRESSES_QUERY_KEY = ["addresses"];

function normalizeAddress(item) {
  if (!item || typeof item !== "object") {
    return item;
  }

  return {
    ...item,
    recipientName: item.recipientName ?? item.namaPenerima ?? "",
    phone: item.phone ?? item.noTelepon ?? "",
    provinceName: item.provinceName ?? item.provinsi ?? "",
    regencyName: item.regencyName ?? item.kabupatenKota ?? "",
    districtName: item.districtName ?? item.kecamatan ?? "",
    villageName: item.villageName ?? item.kelurahan ?? "",
    postalCode: item.postalCode ?? item.kodePos ?? "",
    fullAddress: item.fullAddress ?? item.alamatLengkap ?? "",
  };
}

function extractAddressList(response) {
  const payload = response?.data;
  const rawList = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.items)
      ? payload.items
      : Array.isArray(payload?.addresses)
        ? payload.addresses
        : [];

  return rawList.map(normalizeAddress);
}

function getErrorMessage(error, fallback) {
  return (
    error?.response?.data?.message ||
    (error?.request
      ? "Tidak dapat terhubung ke server. Periksa koneksi Anda."
      : fallback)
  );
}

export function useAddresses(options = {}) {
  return useQuery({
    queryKey: ADDRESSES_QUERY_KEY,
    queryFn: getAddresses,
    select: extractAddressList,
    ...options,
  });
}

export function useCreateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAddress,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      toast.success(response?.message || "Alamat berhasil ditambahkan.");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Gagal menambahkan alamat."));
    },
  });
}

export function useUpdateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ addressId, payload }) => updateAddress(addressId, payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      toast.success(response?.message || "Alamat berhasil diperbarui.");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Gagal memperbarui alamat."));
    },
  });
}

export function useDeleteAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAddress,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      toast.success(response?.message || "Alamat berhasil dihapus.");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Gagal menghapus alamat."));
    },
  });
}

export function useSetDefaultAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setDefaultAddress,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      toast.success(response?.message || "Alamat utama berhasil diperbarui.");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Gagal mengatur alamat utama."));
    },
  });
}
