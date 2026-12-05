import { httpClient } from "../../../services/httpClient";

export async function getProvinces() {
  const response = await httpClient.get("/regions/provinces");
  return response.data;
}

export async function getRegencies(provinceId) {
  const response = await httpClient.get(`/regions/regencies/${provinceId}`);
  return response.data;
}

export async function getDistricts(regencyId) {
  const response = await httpClient.get(`/regions/districts/${regencyId}`);
  return response.data;
}

export async function getVillages(districtId) {
  const response = await httpClient.get(`/regions/villages/${districtId}`);
  return response.data;
}

export async function getAddresses() {
  const response = await httpClient.get("/addresses");
  return response.data;
}

export async function createAddress(payload) {
  const response = await httpClient.post("/addresses", payload);
  return response.data;
}

export async function updateAddress(addressId, payload) {
  const response = await httpClient.put(`/addresses/${addressId}`, payload);
  return response.data;
}

export async function deleteAddress(addressId) {
  const response = await httpClient.delete(`/addresses/${addressId}`);
  return response.data;
}

export async function setDefaultAddress(addressId) {
  const response = await httpClient.patch(`/addresses/${addressId}/default`);
  return response.data;
}
