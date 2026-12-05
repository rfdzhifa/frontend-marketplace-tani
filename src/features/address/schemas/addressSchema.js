import { z } from "zod";

const phoneRegex = /^(?:\+?62|0)8[0-9]{7,13}$/;
const rtRwRegex = /^\d{1,3}$/;
const postalCodeRegex = /^\d{5}$/;

export const structuredAddressFieldsSchema = z
  .object({
    provinceCode: z.string().trim().optional().default(""),
    provinceName: z
      .string()
      .trim()
      .min(1, "Provinsi wajib diisi")
      .max(100, "Nama provinsi maksimal 100 karakter"),
    regencyCode: z.string().trim().optional().default(""),
    regencyName: z
      .string()
      .trim()
      .min(1, "Kabupaten/Kota wajib diisi")
      .max(100, "Nama kabupaten/kota maksimal 100 karakter"),
    districtCode: z.string().trim().optional().default(""),
    districtName: z
      .string()
      .trim()
      .min(1, "Kecamatan wajib diisi")
      .max(100, "Nama kecamatan maksimal 100 karakter"),
    villageCode: z.string().trim().optional().default(""),
    villageName: z
      .string()
      .trim()
      .min(1, "Kelurahan/Desa wajib diisi")
      .max(100, "Nama kelurahan/desa maksimal 100 karakter"),
    hasNoRtRw: z.boolean().optional().default(false),
    rt: z.string().trim().optional().default(""),
    rw: z.string().trim().optional().default(""),
    postalCode: z
      .string()
      .trim()
      .regex(postalCodeRegex, "Kode pos wajib 5 digit angka"),
    fullAddress: z
      .string()
      .trim()
      .min(10, "Alamat lengkap minimal 10 karakter")
      .max(500, "Alamat lengkap maksimal 500 karakter"),
  })
  .superRefine((values, ctx) => {
    if (values.hasNoRtRw) {
      return;
    }

    if (values.rt && !rtRwRegex.test(values.rt)) {
      ctx.addIssue({
        code: "custom",
        path: ["rt"],
        message: "RT harus berupa 1–3 digit angka",
      });
    }

    if (values.rw && !rtRwRegex.test(values.rw)) {
      ctx.addIssue({
        code: "custom",
        path: ["rw"],
        message: "RW harus berupa 1–3 digit angka",
      });
    }
  });

export const addressFormSchema = structuredAddressFieldsSchema.safeExtend({
  label: z
    .string()
    .trim()
    .min(2, "Label alamat minimal 2 karakter")
    .max(50, "Label alamat maksimal 50 karakter"),
  recipientName: z
    .string()
    .trim()
    .min(3, "Nama penerima minimal 3 karakter")
    .max(100, "Nama penerima maksimal 100 karakter"),
  phone: z
    .string()
    .trim()
    .regex(
      phoneRegex,
      "Format nomor telepon tidak valid (contoh: 081234567890)",
    ),
  isDefault: z.boolean().optional().default(false),
});

export function buildAddressPayload(values) {
  const hasNoRtRw = Boolean(values.hasNoRtRw);

  return {
    label: values.label?.trim(),
    recipientName: values.recipientName?.trim(),
    phone: values.phone?.trim(),
    provinceCode: values.provinceCode?.trim() || null,
    provinceName: values.provinceName?.trim(),
    regencyCode: values.regencyCode?.trim() || null,
    regencyName: values.regencyName?.trim(),
    districtCode: values.districtCode?.trim() || null,
    districtName: values.districtName?.trim(),
    villageCode: values.villageCode?.trim() || null,
    villageName: values.villageName?.trim(),
    rt: hasNoRtRw ? null : values.rt?.trim() || null,
    rw: hasNoRtRw ? null : values.rw?.trim() || null,
    postalCode: values.postalCode?.trim(),
    fullAddress: values.fullAddress?.trim(),
    isDefault: Boolean(values.isDefault),
  };
}
