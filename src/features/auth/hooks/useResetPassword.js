import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { resetPassword as resetPasswordApi } from "../api/auth.api";
import { ROUTES } from "../../../constants/routes";

export function useResetPassword() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (payload) => resetPasswordApi(payload),
    onSuccess: (response) => {
      toast.success(
        response?.message ||
          "Password berhasil direset. Silakan masuk dengan password baru.",
      );
      navigate(ROUTES.LOGIN, { replace: true });
    },
  });
}
