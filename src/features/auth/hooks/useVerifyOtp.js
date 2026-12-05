import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { verifyOtp as verifyOtpApi } from "../api/auth.api";
import { ROUTES } from "../../../constants/routes";

export function useVerifyOtp() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (payload) => verifyOtpApi(payload),
    onSuccess: (response) => {
      toast.success(
        response?.message || "Email berhasil diverifikasi. Silakan masuk.",
      );
      navigate(ROUTES.LOGIN, { replace: true });
    },
  });
}
