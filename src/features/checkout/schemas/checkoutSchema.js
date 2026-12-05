import { z } from "zod";
import { structuredAddressFieldsSchema } from "../../address";

const phoneRegex = /^(?:\+?62|0)8[0-9]{7,13}$/;

export const checkoutSchema = z
  .object({
    addressMode: z.enum(["saved", "new"]).default("new"),
    addressId: z.string().trim().optional().default(""),
    namaPenerima: z.string().trim().optional().default(""),
    noTelepon: z.string().trim().optional().default(""),
    provinceCode: z.string().trim().optional().default(""),
    provinceName: z.string().trim().optional().default(""),
    regencyCode: z.string().trim().optional().default(""),
    regencyName: z.string().trim().optional().default(""),
    districtCode: z.string().trim().optional().default(""),
    districtName: z.string().trim().optional().default(""),
    villageCode: z.string().trim().optional().default(""),
    villageName: z.string().trim().optional().default(""),
    hasNoRtRw: z.boolean().optional().default(false),
    rt: z.string().trim().optional().default(""),
    rw: z.string().trim().optional().default(""),
    postalCode: z.string().trim().optional().default(""),
    fullAddress: z.string().trim().optional().default(""),
    saveAddress: z.boolean().optional().default(false),
    addressLabel: z.string().trim().optional().default(""),
    catatan: z
      .string()
      .trim()
      .max(500, "Catatan maksimal 500 karakter")
      .optional()
      .default(""),
  })
  .superRefine((values, ctx) => {
    if (values.addressMode === "saved") {
      if (!values.addressId) {
        ctx.addIssue({
          code: "custom",
          path: ["addressId"],
          message: "Silakan pilih alamat pengiriman tersimpan",
        });
      }
      return;
    }

    if (values.namaPenerima.length < 3) {
      ctx.addIssue({
        code: "custom",
        path: ["namaPenerima"],
        message: "Nama penerima minimal 3 karakter",
      });
    } else if (values.namaPenerima.length > 100) {
      ctx.addIssue({
        code: "custom",
        path: ["namaPenerima"],
        message: "Nama penerima maksimal 100 karakter",
      });
    }

    if (values.noTelepon && !phoneRegex.test(values.noTelepon)) {
      ctx.addIssue({
        code: "custom",
        path: ["noTelepon"],
        message: "Format nomor telepon tidak valid (contoh: 081234567890)",
      });
    }

    const addressResult = structuredAddressFieldsSchema.safeParse(values);
    if (!addressResult.success) {
      for (const issue of addressResult.error.issues) {
        ctx.addIssue({
          code: "custom",
          path: issue.path,
          message: issue.message,
        });
      }
    }

    if (values.saveAddress) {
      if (values.addressLabel.length < 2) {
        ctx.addIssue({
          code: "custom",
          path: ["addressLabel"],
          message: "Label alamat minimal 2 karakter",
        });
      } else if (values.addressLabel.length > 50) {
        ctx.addIssue({
          code: "custom",
          path: ["addressLabel"],
          message: "Label alamat maksimal 50 karakter",
        });
      }
    }
  });
