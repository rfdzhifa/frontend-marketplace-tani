import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { resendOtp as resendOtpApi } from "../api/auth.api";

export function useResendOtp() {
  return useMutation({
    mutationFn: (payload) => resendOtpApi(payload),
    onSuccess: (response) => {
      toast.success(response?.message || "Kode OTP baru telah dikirim");
    },
  });
}
