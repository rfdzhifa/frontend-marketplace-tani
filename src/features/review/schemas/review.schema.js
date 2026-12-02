import { z } from "zod";

export const reviewSchema = z.object({
  rating: z
    .number({
      required_error: "Pilih rating bintang 1 sampai 5",
      invalid_type_error: "Pilih rating bintang 1 sampai 5",
    })
    .int("Rating harus berupa bilangan bulat")
    .min(1, "Pilih rating minimal 1 bintang")
    .max(5, "Rating maksimal 5 bintang"),
  komentar: z
    .string({ required_error: "Komentar wajib diisi" })
    .trim()
    .min(3, "Komentar minimal 3 karakter")
    .max(1000, "Komentar maksimal 1000 karakter"),
});
