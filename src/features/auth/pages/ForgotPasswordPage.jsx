import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import { ArrowLeft, KeyRound, RefreshCw } from "lucide-react";
import { Alert } from "../../../components/atoms/Alert";
import { Button } from "../../../components/atoms/Button";
import { FormField } from "../../../components/molecules/FormField";
import { OtpInput } from "../components/OtpInput";
import { useForgotPassword } from "../hooks/useForgotPassword";
import { useResendOtp } from "../hooks/useResendOtp";
import { useResetPassword } from "../hooks/useResetPassword";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../schemas/auth.schema";
import { ROUTES } from "../../../constants/routes";

const RESEND_COOLDOWN_SECONDS = 60;

function extractApiError(error, fallbackMessage) {
  if (!error) {
    return { errorMessage: "", fieldErrors: [] };
  }
  const data = error.response?.data;
  const fieldErrors = Array.isArray(data?.errors) ? data.errors : [];
  const errorMessage =
    data?.message ||
    (error.request
      ? "Tidak dapat terhubung ke server. Periksa koneksi Anda dan coba lagi."
      : fallbackMessage);

  return { errorMessage, fieldErrors };
}

function parseCooldownSeconds(message) {
  const match = String(message || "").match(/(\d+)\s*detik/i);
  if (match) {
    const parsed = Number(match[1]);
    if (Number.isFinite(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return RESEND_COOLDOWN_SECONDS;
}

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [targetEmail, setTargetEmail] = useState("");
  const [countdown, setCountdown] = useState(0);

  const forgotPasswordMutation = useForgotPassword();
  const resendOtpMutation = useResendOtp();
  const resetPasswordMutation = useResetPassword();

  const requestForm = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const resetForm = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: "",
      otp: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const watchedOtp = useWatch({ control: resetForm.control, name: "otp" });

  useEffect(() => {
    if (countdown <= 0) {
      return undefined;
    }
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const { errorMessage: forgotErrorMessage, fieldErrors: forgotFieldErrors } =
    extractApiError(
      forgotPasswordMutation.error,
      "Gagal mengirim kode OTP reset password.",
    );

  const { errorMessage: resetErrorMessage, fieldErrors: resetFieldErrors } =
    extractApiError(resetPasswordMutation.error, "Gagal mereset password.");

  const { errorMessage: resendErrorMessage } = extractApiError(
    resendOtpMutation.error,
    "Gagal mengirim ulang kode OTP.",
  );

  useEffect(() => {
    if (Array.isArray(forgotFieldErrors) && forgotFieldErrors.length > 0) {
      forgotFieldErrors.forEach((item) => {
        if (item?.field === "email") {
          requestForm.setError("email", {
            type: "server",
            message: item.message,
          });
        }
      });
    }
  }, [forgotFieldErrors, requestForm]);

  useEffect(() => {
    if (Array.isArray(resetFieldErrors) && resetFieldErrors.length > 0) {
      resetFieldErrors.forEach((item) => {
        if (
          item?.field === "email" ||
          item?.field === "otp" ||
          item?.field === "newPassword"
        ) {
          resetForm.setError(item.field, {
            type: "server",
            message: item.message,
          });
        }
      });
    }
  }, [resetFieldErrors, resetForm]);

  const handleRequestOtp = async (values) => {
    requestForm.clearErrors();
    const normalizedEmail = values.email.trim().toLowerCase();

    try {
      await forgotPasswordMutation.mutateAsync({ email: normalizedEmail });
      setTargetEmail(normalizedEmail);
      resetForm.reset({
        email: normalizedEmail,
        otp: "",
        newPassword: "",
        confirmPassword: "",
      });
      setCountdown(RESEND_COOLDOWN_SECONDS);
      setStep(2);
    } catch (err) {
      if (
        err?.response?.status === 429 &&
        err?.response?.data?.code === "OTP_RESEND_COOLDOWN"
      ) {
        setTargetEmail(normalizedEmail);
        resetForm.setValue("email", normalizedEmail);
        setCountdown(parseCooldownSeconds(err.response.data.message));
        setStep(2);
      }
    }
  };

  const handleResetSubmit = (values) => {
    resetForm.clearErrors();
    resetPasswordMutation.mutate({
      email: values.email.trim().toLowerCase(),
      otp: values.otp,
      newPassword: values.newPassword,
    });
  };

  const handleResendResetOtp = async () => {
    if (!targetEmail) return;
    resetPasswordMutation.reset();

    try {
      await resendOtpMutation.mutateAsync({
        email: targetEmail,
        purpose: "PASSWORD_RESET",
      });
      setCountdown(RESEND_COOLDOWN_SECONDS);
    } catch (err) {
      if (
        err?.response?.status === 429 &&
        err?.response?.data?.code === "OTP_RESEND_COOLDOWN"
      ) {
        setCountdown(parseCooldownSeconds(err.response.data.message));
      }
    }
  };

  const showForgotAlert =
    Boolean(forgotErrorMessage) &&
    (!Array.isArray(forgotFieldErrors) || forgotFieldErrors.length === 0);

  const showResetAlert =
    Boolean(resetErrorMessage) &&
    (!Array.isArray(resetFieldErrors) || resetFieldErrors.length === 0);

  const isBusy =
    forgotPasswordMutation.isPending ||
    resendOtpMutation.isPending ||
    resetPasswordMutation.isPending;

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <div className="bg-primary-50 text-primary-700 mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full">
          <KeyRound className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="text-h3 text-ink font-semibold">
          {step === 1 ? "Lupa Password" : "Buat Password Baru"}
        </h1>
        <p className="text-body-sm text-ink-soft">
          {step === 1
            ? "Masukkan email terdaftar Anda untuk menerima kode OTP reset password."
            : "Masukkan kode OTP 6 digit dari email beserta password baru Anda."}
        </p>
      </div>

      {step === 1 && (
        <>
          {showForgotAlert && (
            <Alert variant="error">{forgotErrorMessage}</Alert>
          )}

          <form
            onSubmit={requestForm.handleSubmit(handleRequestOtp)}
            noValidate
            className="space-y-5"
          >
            <FormField
              id="forgot-email"
              type="email"
              label="Email"
              isRequired
              placeholder="nama@email.com"
              autoComplete="email"
              disabled={isBusy}
              error={requestForm.formState.errors.email?.message}
              {...requestForm.register("email")}
            />

            <Button
              type="submit"
              isLoading={forgotPasswordMutation.isPending}
              className="w-full"
            >
              Kirim Kode OTP
            </Button>
          </form>
        </>
      )}

      {step === 2 && (
        <>
          {showResetAlert && <Alert variant="error">{resetErrorMessage}</Alert>}
          {resendErrorMessage && !showResetAlert && (
            <Alert variant="error">{resendErrorMessage}</Alert>
          )}

          <div className="border-border bg-canvas flex items-center justify-between gap-3 rounded-sm border px-3.5 py-2.5">
            <div className="min-w-0">
              <p className="text-caption text-ink-muted">Email tujuan</p>
              <p className="text-body-sm text-ink truncate font-medium">
                {targetEmail}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                forgotPasswordMutation.reset();
                resetPasswordMutation.reset();
                resendOtpMutation.reset();
                setStep(1);
              }}
              disabled={isBusy}
              className="text-caption text-primary-600 hover:text-primary-700 shrink-0 font-semibold hover:underline disabled:opacity-50"
            >
              Ganti email
            </button>
          </div>

          <form
            onSubmit={resetForm.handleSubmit(handleResetSubmit)}
            noValidate
            className="space-y-4"
          >
            <input type="hidden" {...resetForm.register("email")} />

            <OtpInput
              id="reset-otp-code"
              label="Kode OTP (6 digit)"
              value={watchedOtp}
              disabled={isBusy}
              hasError={Boolean(resetForm.formState.errors.otp)}
              error={resetForm.formState.errors.otp?.message}
              onChange={(nextOtp) =>
                resetForm.setValue("otp", nextOtp, {
                  shouldValidate:
                    Boolean(resetForm.formState.errors.otp) ||
                    nextOtp.length === 6,
                })
              }
            />

            <FormField
              id="reset-new-password"
              type="password"
              label="Password Baru"
              isRequired
              placeholder="Minimal 8 karakter huruf dan angka"
              autoComplete="new-password"
              helperText="Minimal 8 karakter, wajib mengandung huruf dan angka"
              disabled={isBusy}
              error={resetForm.formState.errors.newPassword?.message}
              {...resetForm.register("newPassword")}
            />

            <FormField
              id="reset-confirm-password"
              type="password"
              label="Konfirmasi Password Baru"
              isRequired
              placeholder="Ulangi password baru Anda"
              autoComplete="new-password"
              disabled={isBusy}
              error={resetForm.formState.errors.confirmPassword?.message}
              {...resetForm.register("confirmPassword")}
            />

            <Button
              type="submit"
              isLoading={resetPasswordMutation.isPending}
              disabled={resendOtpMutation.isPending}
              className="w-full"
            >
              Reset Password
            </Button>
          </form>

          <div className="text-body-sm text-ink-soft flex flex-wrap items-center justify-center gap-1.5 pt-1">
            <span>Belum menerima kode?</span>
            {countdown > 0 ? (
              <span className="text-ink-muted tabular font-medium">
                Kirim ulang dalam {countdown} detik
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResendResetOtp}
                disabled={isBusy}
                className="text-primary-600 hover:text-primary-700 inline-flex items-center gap-1 font-semibold hover:underline disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${resendOtpMutation.isPending ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span>
                  {resendOtpMutation.isPending
                    ? "Mengirim..."
                    : "Kirim Ulang OTP"}
                </span>
              </button>
            )}
          </div>
        </>
      )}

      <div className="border-border border-t pt-4 text-center">
        <Link
          to={ROUTES.LOGIN}
          className="text-body-sm text-ink-soft hover:text-ink inline-flex items-center gap-1.5 font-medium"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke halaman masuk</span>
        </Link>
      </div>
    </div>
  );
}
