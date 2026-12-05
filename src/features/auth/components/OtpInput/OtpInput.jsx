import { useRef } from "react";
import { cn } from "../../../../utils/cn";

export function OtpInput({
  id = "otp-input",
  label = "Kode OTP",
  value = "",
  onChange,
  length = 6,
  disabled = false,
  hasError = false,
  error = "",
}) {
  const inputRefs = useRef([]);

  const digits = Array.from({ length }, (_, index) => value[index] || "");

  const focusBox = (index) => {
    const target = inputRefs.current[index];
    if (target) {
      target.focus();
      target.select();
    }
  };

  const commitDigits = (nextDigits) => {
    onChange?.(nextDigits.join("").slice(0, length));
  };

  const handleChange = (index, event) => {
    const cleaned = event.target.value.replace(/\D/g, "");
    if (!cleaned) {
      const nextDigits = [...digits];
      nextDigits[index] = "";
      commitDigits(nextDigits);
      return;
    }

    const nextDigits = [...digits];
    if (cleaned.length === 1) {
      nextDigits[index] = cleaned;
      commitDigits(nextDigits);
      if (index < length - 1) {
        focusBox(index + 1);
      }
      return;
    }

    const chars = cleaned.slice(0, length - index).split("");
    chars.forEach((char, offset) => {
      nextDigits[index + offset] = char;
    });
    commitDigits(nextDigits);
    const nextFocusIndex = Math.min(index + chars.length, length - 1);
    focusBox(nextFocusIndex);
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace") {
      if (digits[index]) {
        const nextDigits = [...digits];
        nextDigits[index] = "";
        commitDigits(nextDigits);
        event.preventDefault();
        return;
      }
      if (index > 0) {
        const nextDigits = [...digits];
        nextDigits[index - 1] = "";
        commitDigits(nextDigits);
        focusBox(index - 1);
        event.preventDefault();
      }
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusBox(index - 1);
      return;
    }

    if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      focusBox(index + 1);
    }
  };

  const handlePaste = (index, event) => {
    event.preventDefault();
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);

    if (!pastedDigits) {
      return;
    }

    const nextDigits = [...digits];
    const startIndex = pastedDigits.length >= length ? 0 : index;
    const chars = pastedDigits.slice(0, length - startIndex).split("");
    chars.forEach((char, offset) => {
      nextDigits[startIndex + offset] = char;
    });

    commitDigits(nextDigits);
    const focusIndex = Math.min(startIndex + chars.length - 1, length - 1);
    focusBox(focusIndex);
  };

  const showError = Boolean(hasError || error);

  return (
    <div className="space-y-2">
      {label && (
        <label
          htmlFor={`${id}-0`}
          className="text-body-sm text-ink block font-medium"
        >
          {label} <span className="text-danger-600">*</span>
        </label>
      )}

      <div
        role="group"
        aria-label={label}
        className="grid grid-cols-6 gap-2 sm:gap-2.5"
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            id={`${id}-${index}`}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={length}
            value={digit}
            disabled={disabled}
            aria-label={`Digit OTP ${index + 1} dari ${length}`}
            aria-invalid={showError ? "true" : "false"}
            onChange={(event) => handleChange(index, event)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={(event) => handlePaste(index, event)}
            onFocus={(event) => event.target.select()}
            className={cn(
              "bg-surface text-h4 text-ink tabular h-12 w-full rounded-sm border text-center font-semibold transition-colors duration-150 ease-out motion-reduce:transition-none",
              "focus-visible:border-primary-600 focus-visible:ring-primary-100 focus-visible:ring-2 focus-visible:outline-none",
              showError
                ? "border-danger-600 focus-visible:border-danger-600 focus-visible:ring-danger-50"
                : "border-border",
              disabled &&
                "bg-canvas text-ink-soft focus-visible:border-border cursor-not-allowed focus-visible:ring-0",
            )}
          />
        ))}
      </div>

      {error && (
        <p role="alert" className="text-caption text-danger-600 font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
