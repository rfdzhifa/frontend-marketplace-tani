import { useQuery } from "@tanstack/react-query";
import {
  getDistricts,
  getProvinces,
  getRegencies,
  getVillages,
} from "../api/address.api";

const REGION_STALE_TIME = 30 * 60 * 1000;

function extractRegionItems(response) {
  const payload = response?.data;
  const items = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.items)
      ? payload.items
      : [];

  return items.map((item) => ({
    ...item,
    code: String(item.code ?? item.id ?? ""),
    name: item.name || "",
  }));
}

export function useProvinces(options = {}) {
  return useQuery({
    queryKey: ["regions", "provinces"],
    queryFn: getProvinces,
    select: extractRegionItems,
    staleTime: REGION_STALE_TIME,
    retry: 1,
    ...options,
  });
}

export function useRegencies(provinceCode, options = {}) {
  return useQuery({
    queryKey: ["regions", "regencies", provinceCode || ""],
    queryFn: () => getRegencies(provinceCode),
    select: extractRegionItems,
    enabled: Boolean(provinceCode) && (options.enabled ?? true),
    staleTime: REGION_STALE_TIME,
    retry: 1,
    ...options,
  });
}

export function useDistricts(regencyCode, options = {}) {
  return useQuery({
    queryKey: ["regions", "districts", regencyCode || ""],
    queryFn: () => getDistricts(regencyCode),
    select: extractRegionItems,
    enabled: Boolean(regencyCode) && (options.enabled ?? true),
    staleTime: REGION_STALE_TIME,
    retry: 1,
    ...options,
  });
}

export function useVillages(districtCode, options = {}) {
  return useQuery({
    queryKey: ["regions", "villages", districtCode || ""],
    queryFn: () => getVillages(districtCode),
    select: extractRegionItems,
    enabled: Boolean(districtCode) && (options.enabled ?? true),
    staleTime: REGION_STALE_TIME,
    retry: 1,
    ...options,
  });
}
