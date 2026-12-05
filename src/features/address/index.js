// API
export {
  createAddress,
  deleteAddress,
  getAddresses,
  getDistricts,
  getProvinces,
  getRegencies,
  getVillages,
  setDefaultAddress,
  updateAddress,
} from "./api/address.api";

// Hooks
export {
  ADDRESSES_QUERY_KEY,
  useAddresses,
  useCreateAddress,
  useDeleteAddress,
  useSetDefaultAddress,
  useUpdateAddress,
} from "./hooks/useAddresses";
export {
  useDistricts,
  useProvinces,
  useRegencies,
  useVillages,
} from "./hooks/useRegions";

// Schemas
export {
  addressFormSchema,
  buildAddressPayload,
  structuredAddressFieldsSchema,
} from "./schemas/addressSchema";

// Components
export { AddressBookSection } from "./components/AddressBookSection";
export { AddressFormDialog } from "./components/AddressFormDialog";
export { StructuredAddressFields } from "./components/StructuredAddressFields";
