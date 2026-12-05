import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, PlusCircle } from "lucide-react";
import { checkoutSchema } from "../schemas/checkoutSchema";
import {
  ShippingAddressBlock,
  StructuredAddressFields,
} from "../../address";
import { Badge } from "../../../components/atoms/Badge";
import { Skeleton } from "../../../components/atoms/Skeleton";
import { Textarea } from "../../../components/atoms/Textarea";
import { FormField } from "../../../components/molecules/FormField";
import { cn } from "../../../utils/cn";

export function CheckoutForm({
  formId = "checkout-form",
  defaultValues,
  addresses = [],
  isLoadingAddresses = false,
  isAddressesError = false,
  onSubmit,
  disabled = false,
}) {
  const hasSavedAddresses = addresses.length > 0 && !isAddressesError;
  const hasInitializedAddressMode = useRef(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      addressMode: "new",
      addressId: "",
      namaPenerima: defaultValues?.namaPenerima || "",
      noTelepon: defaultValues?.noTelepon || "",
      provinceCode: "",
      provinceName: "",
      regencyCode: "",
      regencyName: "",
      districtCode: "",
      districtName: "",
      villageCode: "",
      villageName: "",
      hasNoRtRw: false,
      rt: "",
      rw: "",
      postalCode: "",
      fullAddress: "",
      saveAddress: false,
      addressLabel: "",
      catatan: defaultValues?.catatan || "",
    },
  });

  const addressMode = watch("addressMode");
  const selectedAddressId = watch("addressId");
  const saveAddress = Boolean(watch("saveAddress"));

  useEffect(() => {
    if (defaultValues?.namaPenerima || defaultValues?.noTelepon) {
      reset((prev) => ({
        ...prev,
        namaPenerima: prev.namaPenerima || defaultValues.namaPenerima || "",
        noTelepon: prev.noTelepon || defaultValues.noTelepon || "",
      }));
    }
  }, [defaultValues?.namaPenerima, defaultValues?.noTelepon, reset]);

  useEffect(() => {
    if (isLoadingAddresses) {
      return;
    }

    if (!hasSavedAddresses) {
      hasInitializedAddressMode.current = true;
      setValue("addressMode", "new");
      setValue("addressId", "");
      return;
    }

    if (!hasInitializedAddressMode.current) {
      const defaultAddress =
        addresses.find((item) => item.isDefault) || addresses[0];
      hasInitializedAddressMode.current = true;
      setValue("addressMode", "saved");
      setValue("addressId", String(defaultAddress.id));
    }
  }, [addresses, hasSavedAddresses, isLoadingAddresses, setValue]);

  const handleSelectSavedAddress = (addressId) => {
    if (disabled) return;
    setValue("addressMode", "saved", { shouldValidate: true });
    setValue("addressId", String(addressId), { shouldValidate: true });
  };

  const handleSelectNewAddress = () => {
    if (disabled) return;
    setValue("addressMode", "new", { shouldValidate: true });
    setValue("addressId", "", { shouldValidate: true });
  };

  const handleToggleSaveAddress = (event) => {
    const checked = event.target.checked;
    setValue("saveAddress", checked, {
      shouldDirty: true,
      shouldValidate: true,
    });
    if (!checked) {
      setValue("addressLabel", "", {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
  };

  const showNewAddressForm =
    !isLoadingAddresses && (!hasSavedAddresses || addressMode === "new");

  return (
    <form
      id={formId}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border-border bg-surface space-y-5 rounded-2xl border p-5 sm:p-6"
    >
      <div className="border-border flex items-center gap-2.5 border-b pb-4">
        <span className="bg-primary-50 text-primary-700 flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
          <MapPin className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-h4 text-ink font-semibold">
            Data Penerima & Pengiriman
          </h2>
          <p className="text-caption text-ink-muted">
            Pilih alamat tersimpan atau isi alamat pengiriman baru dengan
            lengkap.
          </p>
        </div>
      </div>

      {isLoadingAddresses && (
        <div className="space-y-3" aria-busy="true">
          <Skeleton className="h-24 w-full rounded-xl" />
          <Skeleton className="h-24 w-full rounded-xl" />
        </div>
      )}

      {!isLoadingAddresses && hasSavedAddresses && (
        <div className="space-y-3">
          <p className="text-body-sm text-ink font-medium">
            Pilih Alamat Pengiriman
          </p>

          <div
            className="space-y-2.5"
            role="radiogroup"
            aria-label="Alamat Pengiriman Tersimpan"
          >
            {addresses.map((address) => {
              const isSelected =
                addressMode === "saved" &&
                selectedAddressId === String(address.id);

              return (
                <label
                  key={address.id}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors",
                    isSelected
                      ? "border-primary-600 bg-primary-50/40 ring-primary-100 ring-2"
                      : "border-border hover:border-primary-300 bg-surface",
                    disabled && "cursor-not-allowed opacity-70",
                  )}
                >
                  <input
                    type="radio"
                    name="checkout-address-choice"
                    checked={isSelected}
                    disabled={disabled}
                    onChange={() => handleSelectSavedAddress(address.id)}
                    className="text-primary-600 focus:ring-primary-600 mt-1 h-4 w-4 shrink-0"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-body-sm text-ink font-semibold">
                        {address.label || "Alamat"}
                      </span>
                      {address.isDefault && (
                        <Badge tone="primary">Utama</Badge>
                      )}
                    </div>
                    <p className="text-body-sm text-ink font-medium">
                      {address.recipientName}
                      {address.phone && (
                        <span className="text-ink-soft tabular font-normal">
                          {" "}
                          · {address.phone}
                        </span>
                      )}
                    </p>
                    <ShippingAddressBlock address={address} />
                  </div>
                </label>
              );
            })}

            <label
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors",
                addressMode === "new"
                  ? "border-primary-600 bg-primary-50/40 ring-primary-100 ring-2"
                  : "border-border hover:border-primary-300 bg-surface",
                disabled && "cursor-not-allowed opacity-70",
              )}
            >
              <input
                type="radio"
                name="checkout-address-choice"
                checked={addressMode === "new"}
                disabled={disabled}
                onChange={handleSelectNewAddress}
                className="text-primary-600 focus:ring-primary-600 h-4 w-4 shrink-0"
              />
              <div className="flex items-center gap-2">
                <PlusCircle
                  className="text-primary-600 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-body-sm text-ink font-semibold">
                  Gunakan alamat baru
                </span>
              </div>
            </label>
          </div>

          {errors.addressId?.message && (
            <p className="text-caption text-danger-600" role="alert">
              {errors.addressId.message}
            </p>
          )}
        </div>
      )}

      {showNewAddressForm && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id="namaPenerima"
              label="Nama Penerima"
              isRequired
              placeholder="Contoh: Budi Santoso"
              disabled={disabled}
              error={errors.namaPenerima?.message}
              {...register("namaPenerima")}
            />

            <FormField
              id="noTelepon"
              label="Nomor Telepon"
              placeholder="Contoh: 081234567890"
              helperText="Opsional, format nomor Indonesia (08... / +628...)"
              disabled={disabled}
              error={errors.noTelepon?.message}
              {...register("noTelepon")}
            />
          </div>

          <StructuredAddressFields
            register={register}
            setValue={setValue}
            watch={watch}
            errors={errors}
            disabled={disabled}
            idPrefix="checkout-address"
          />

          <div className="border-border bg-canvas/60 space-y-3 rounded-xl border p-4">
            <label
              htmlFor="checkout-save-address"
              className="text-body-sm text-ink inline-flex cursor-pointer items-center gap-2 font-medium select-none"
            >
              <input
                id="checkout-save-address"
                type="checkbox"
                checked={saveAddress}
                disabled={disabled}
                onChange={handleToggleSaveAddress}
                className="border-border text-primary-600 focus:ring-primary-600 h-4 w-4 rounded-xs"
              />
              <span>Simpan ke Buku Alamat saya</span>
            </label>

            {saveAddress && (
              <FormField
                id="checkout-address-label"
                label="Label Alamat"
                isRequired
                placeholder="Contoh: Rumah, Kantor, Kos"
                disabled={disabled}
                error={errors.addressLabel?.message}
                {...register("addressLabel")}
              />
            )}
          </div>
        </div>
      )}

      <FormField
        id="catatan"
        label="Catatan untuk Petani"
        helperText="Opsional, maksimal 500 karakter"
        error={errors.catatan?.message}
      >
        <Textarea
          id="catatan"
          rows={2}
          placeholder="Contoh: Tolong pilih sayuran yang masih segar, titip di pos satpam"
          disabled={disabled}
          hasError={Boolean(errors.catatan)}
          {...register("catatan")}
        />
      </FormField>
    </form>
  );
}

