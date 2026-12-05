import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation, useSearchParams } from "react-router";
import { MailCheck, RefreshCw } from "lucide-react";
import { Alert } from "../../../components/atoms/Alert";
import { Button } from "../../../components/atoms/Button";
import { FormField } from "../../../components/molecules/FormField";
import { OtpInput } from "../components/OtpInput";
import { useResendOtp } from "../hooks/useResendOtp";
import { useVerifyOtp } from "../hooks/useVerifyOtp";
import { verifyOtpSchema } from "../schemas/auth.schema";
import { ROUTES } from "../../../constants/routes";

const RESEND_COOLDOWN_SECONDS = 60;

function extractApiError(error, fallbackMessage) {
  if (!error) {
    return { statusCode: null, code: null, errorMessage: "", fieldErrors: [] };
  }
  const statusCode = error.response?.status || null;
  const data = error.response?.data;
  const code = data?.code || null;
  const fieldErrors = Array.isArray(data?.errors) ? data.errors : [];
  const errorMessage =
    data?.message ||
    (error.request
      ? "Tidak dapat terhubung ke server. Periksa koneksi Anda dan coba lagi."
      : fallbackMessage);

  return { statusCode, code, errorMessage, fieldErrors };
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

export default function VerifyOtpPage() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialEmail = location.state?.email || searchParams.get("email") || "";
  const fromRegister = Boolean(location.state?.fromRegister);
  const fromLogin = Boolean(location.state?.fromLogin);

  const [isEditingEmail, setIsEditingEmail] = useState(!initialEmail);
  const [countdown, setCountdown] = useState(
    fromRegister ? RESEND_COOLDOWN_SECONDS : 0,
  );

  const verifyMutation = useVerifyOtp();
  const resendMutation = useResendOtp();

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: {
      email: initialEmail,
      otp: "",
    },
  });

  const watchedEmail = useWatch({ control, name: "email" });
  const watchedOtp = useWatch({ control, name: "otp" });

  useEffect(() => {
    if (countdown <= 0) {
      return undefined;
    }
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const { errorMessage: verifyErrorMessage, fieldErrors } = extractApiError(
    verifyMutation.error,
    "Gagal memverifikasi kode OTP.",
  );
  const { errorMessage: resendErrorMessage } = extractApiError(
    resendMutation.error,
    "Gagal mengirim ulang kode OTP.",
  );

  useEffect(() => {
    if (Array.isArray(fieldErrors) && fieldErrors.length > 0) {
      fieldErrors.forEach((item) => {
        if (item?.field === "email" || item?.field === "otp") {
          setError(item.field, {
            type: "server",
            message: item.message,
          });
        }
      });
    }
  }, [fieldErrors, setError]);

  const showGeneralVerifyAlert =
    Boolean(verifyErrorMessage) &&
    (!Array.isArray(fieldErrors) || fieldErrors.length === 0);

  const handleVerifySubmit = (values) => {
    clearErrors();
    verifyMutation.mutate({
      email: values.email.trim().toLowerCase(),
      otp: values.otp,
    });
  };

  const handleResend = async () => {
    const normalizedEmail = (watchedEmail || "").trim().toLowerCase();
    if (
      !normalizedEmail ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
    ) {
      setIsEditingEmail(true);
      setError("email", {
        type: "manual",
        message: "Masukkan alamat email yang valid terlebih dahulu",
      });
      return;
    }

    clearErrors("email");
    verifyMutation.reset();

    try {
      await resendMutation.mutateAsync({
        email: normalizedEmail,
        purpose: "EMAIL_VERIFICATION",
      });
      setCountdown(RESEND_COOLDOWN_SECONDS);
      setSearchParams({ email: normalizedEmail }, { replace: true });
    } catch (err) {
      if (
        err?.response?.status === 429 &&
        err?.response?.data?.code === "OTP_RESEND_COOLDOWN"
      ) {
        setCountdown(parseCooldownSeconds(err.response.data.message));
      }
    }
  };

  const isBusy = verifyMutation.isPending || resendMutation.isPending;

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <div className="bg-primary-50 text-primary-700 mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full">
          <MailCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="text-h3 text-ink font-semibold">Verifikasi Email</h1>
        <p className="text-body-sm text-ink-soft">
          Masukkan kode OTP 6 digit yang telah dikirim ke email Anda untuk
          mengaktifkan akun.
        </p>
      </div>

      {fromLogin && (
        <Alert variant="info">
          Akun Anda belum terverifikasi. Masukkan kode OTP dari email atau klik{" "}
          <strong>Kirim Ulang OTP</strong> untuk mendapatkan kode baru.
        </Alert>
      )}

      {showGeneralVerifyAlert && (
        <Alert variant="error">{verifyErrorMessage}</Alert>
      )}

      {resendErrorMessage && !showGeneralVerifyAlert && (
        <Alert variant="error">{resendErrorMessage}</Alert>
      )}

      <form
        onSubmit={handleSubmit(handleVerifySubmit)}
        noValidate
        className="space-y-5"
      >
        {isEditingEmail || !watchedEmail ? (
          <FormField
            id="verify-otp-email"
            type="email"
            label="Email"
            isRequired
            placeholder="nama@email.com"
            autoComplete="email"
            disabled={isBusy}
            error={errors.email?.message}
            {...register("email")}
          />
        ) : (
          <div className="border-border bg-canvas flex items-center justify-between gap-3 rounded-sm border px-3.5 py-2.5">
            <div className="min-w-0">
              <p className="text-caption text-ink-muted">Email tujuan</p>
              <p className="text-body-sm text-ink truncate font-medium">
                {watchedEmail}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsEditingEmail(true)}
              disabled={isBusy}
              className="text-caption text-primary-600 hover:text-primary-700 shrink-0 font-semibold hover:underline disabled:opacity-50"
            >
              Ganti email
            </button>
          </div>
        )}

        <OtpInput
          id="verify-otp-code"
          label="Kode OTP (6 digit)"
          value={watchedOtp}
          disabled={isBusy}
          hasError={Boolean(errors.otp)}
          error={errors.otp?.message}
          onChange={(nextOtp) =>
            setValue("otp", nextOtp, {
              shouldValidate: Boolean(errors.otp) || nextOtp.length === 6,
            })
          }
        />

        <Button
          type="submit"
          isLoading={verifyMutation.isPending}
          disabled={resendMutation.isPending}
          className="w-full"
        >
          Verifikasi Email
        </Button>
      </form>

      <div className="border-border space-y-3 border-t pt-4 text-center">
        <div className="text-body-sm text-ink-soft flex flex-wrap items-center justify-center gap-1.5">
          <span>Tidak menerima kode?</span>
          {countdown > 0 ? (
            <span className="text-ink-muted tabular font-medium">
              Kirim ulang dalam {countdown} detik
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              disabled={isBusy}
              className="text-primary-600 hover:text-primary-700 inline-flex items-center gap-1 font-semibold hover:underline disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${resendMutation.isPending ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>
                {resendMutation.isPending ? "Mengirim..." : "Kirim Ulang OTP"}
              </span>
            </button>
          )}
        </div>

        <p className="text-body-sm text-ink-soft">
          Sudah terverifikasi?{" "}
          <Link
            to={ROUTES.LOGIN}
            className="text-primary-600 hover:text-primary-700 font-semibold focus-visible:underline focus-visible:outline-none"
          >
            Kembali ke halaman masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
