import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { forgotPassword as forgotPasswordApi } from "../api/auth.api";

export function useForgotPassword() {
  return useMutation({
    mutationFn: (payload) => forgotPasswordApi(payload),
    onSuccess: (response) => {
      toast.success(
        response?.message ||
          "Jika email terdaftar, kode OTP reset password telah dikirim",
      );
    },
  });
}
