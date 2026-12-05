import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { register as registerApi } from "../api/auth.api";
import { getVerifyOtpPath } from "../../../constants/routes";

export function useRegister() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (payload) => registerApi(payload),
    onSuccess: (_response, variables) => {
      toast.success(
        "Registrasi berhasil. Silakan cek email Anda untuk kode OTP verifikasi.",
      );
      navigate(getVerifyOtpPath(variables.email), {
        replace: true,
        state: {
          email: variables.email,
          fromRegister: true,
        },
      });
    },
  });
}
