import { useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { Alert } from "../../../components/atoms/Alert";
import { Button } from "../../../components/atoms/Button";
import { FormField } from "../../../components/molecules/FormField";
import {
  addressFormSchema,
  buildAddressPayload,
} from "../schemas/addressSchema";
import { StructuredAddressFields } from "./StructuredAddressFields";

function getInitialValues(initialAddress) {
  if (!initialAddress) {
    return {
      label: "",
      recipientName: "",
      phone: "",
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
      isDefault: false,
    };
  }

  const hasNoRtRw = !initialAddress.rt && !initialAddress.rw;

  return {
    label: initialAddress.label || "",
    recipientName: initialAddress.recipientName || "",
    phone: initialAddress.phone || "",
    provinceCode: initialAddress.provinceCode || "",
    provinceName: initialAddress.provinceName || "",
    regencyCode: initialAddress.regencyCode || "",
    regencyName: initialAddress.regencyName || "",
    districtCode: initialAddress.districtCode || "",
    districtName: initialAddress.districtName || "",
    villageCode: initialAddress.villageCode || "",
    villageName: initialAddress.villageName || "",
    hasNoRtRw,
    rt: initialAddress.rt || "",
    rw: initialAddress.rw || "",
    postalCode: initialAddress.postalCode || "",
    fullAddress: initialAddress.fullAddress || "",
    isDefault: Boolean(initialAddress.isDefault),
  };
}

const SERVER_FIELD_MAP = {
  label: "label",
  recipientName: "recipientName",
  namaPenerima: "recipientName",
  phone: "phone",
  noTelepon: "phone",
  provinceCode: "provinceName",
  provinceName: "provinceName",
  provinsi: "provinceName",
  regencyCode: "regencyName",
  regencyName: "regencyName",
  kabupatenKota: "regencyName",
  districtCode: "districtName",
  districtName: "districtName",
  kecamatan: "districtName",
  villageCode: "villageName",
  villageName: "villageName",
  kelurahan: "villageName",
  rt: "rt",
  rw: "rw",
  postalCode: "postalCode",
  kodePos: "postalCode",
  fullAddress: "fullAddress",
  alamatLengkap: "fullAddress",
};

export function AddressFormDialog({
  open,
  onOpenChange,
  initialAddress = null,
  isSubmitting = false,
  errorMessage = "",
  fieldErrors = [],
  onSubmit,
}) {
  const isEditMode = Boolean(initialAddress?.id);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(addressFormSchema),
    defaultValues: getInitialValues(initialAddress),
  });

  useEffect(() => {
    if (open) {
      reset(getInitialValues(initialAddress));
    }
  }, [open, initialAddress, reset]);

  useEffect(() => {
    if (!Array.isArray(fieldErrors) || fieldErrors.length === 0) {
      return;
    }

    fieldErrors.forEach((item) => {
      if (!item?.field || !item?.message) return;
      const targetField = SERVER_FIELD_MAP[item.field];
      if (targetField) {
        setError(targetField, {
          type: "server",
          message: item.message,
        });
      }
    });
  }, [fieldErrors, setError]);

  const handleFormSubmit = (values) => {
    clearErrors();
    onSubmit?.(buildAddressPayload(values));
  };

  const hasMappedFieldErrors =
    Array.isArray(fieldErrors) &&
    fieldErrors.some((item) => item?.field && SERVER_FIELD_MAP[item.field]);
  const showGeneralAlert = Boolean(errorMessage) && !hasMappedFieldErrors;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-ink/40 fixed inset-0 z-40 backdrop-blur-[1px]" />
        <Dialog.Content className="bg-surface border-border fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-md border p-6 shadow-lg focus:outline-none">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-h3 text-ink font-semibold">
                {isEditMode ? "Edit Alamat" : "Tambah Alamat Baru"}
              </Dialog.Title>
              <Dialog.Description className="text-body-sm text-ink-soft mt-1">
                Lengkapi detail penerima dan alamat terstruktur untuk pengiriman
                pesanan.
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Tutup dialog"
                disabled={isSubmitting}
                className="text-ink-soft hover:text-ink hover:bg-canvas rounded-sm p-1.5 transition-colors disabled:opacity-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {showGeneralAlert && (
            <Alert variant="error" className="mb-4">
              {errorMessage}
            </Alert>
          )}

          <form
            onSubmit={handleSubmit(handleFormSubmit)}
            className="space-y-4"
            noValidate
          >
            <FormField
              id="address-form-label"
              label="Label Alamat"
              isRequired
              error={errors.label?.message}
              placeholder="Contoh: Rumah, Kantor, Kos"
              disabled={isSubmitting}
              {...register("label")}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                id="address-form-recipient"
                label="Nama Penerima"
                isRequired
                error={errors.recipientName?.message}
                placeholder="Nama lengkap penerima"
                disabled={isSubmitting}
                {...register("recipientName")}
              />

              <FormField
                id="address-form-phone"
                label="Nomor Telepon"
                isRequired
                error={errors.phone?.message}
                placeholder="081234567890"
                inputMode="tel"
                disabled={isSubmitting}
                {...register("phone")}
              />
            </div>

            <StructuredAddressFields
              register={register}
              setValue={setValue}
              watch={watch}
              errors={errors}
              disabled={isSubmitting}
              idPrefix="address-form"
            />

            <label
              htmlFor="address-form-default"
              className="text-body-sm text-ink inline-flex cursor-pointer items-center gap-2 pt-1 select-none"
            >
              <input
                id="address-form-default"
                type="checkbox"
                disabled={isSubmitting}
                className="border-border text-primary-600 focus:ring-primary-600 h-4 w-4 rounded-xs"
                {...register("isDefault")}
              />
              <span>Jadikan sebagai alamat utama</span>
            </label>

            <div className="border-border flex flex-col-reverse gap-3 border-t pt-4 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="secondary"
                disabled={isSubmitting}
                onClick={() => onOpenChange(false)}
              >
                Batal
              </Button>
              <Button type="submit" isLoading={isSubmitting}>
                {isEditMode ? "Simpan Perubahan" : "Simpan Alamat"}
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
