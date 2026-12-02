import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "../../../utils/cn";

const RATING_LABELS = {
  1: "Sangat Buruk",
  2: "Kurang",
  3: "Cukup",
  4: "Baik",
  5: "Sangat Baik",
};

export function StarRatingInput({
  value = 0,
  onChange,
  disabled = false,
  error,
  id = "rating-input",
}) {
  const [hoverValue, setHoverValue] = useState(0);
  const activeValue = hoverValue || value;

  return (
    <div className="space-y-2">
      <div
        id={id}
        role="radiogroup"
        aria-label="Rating produk"
        className="flex flex-wrap items-center gap-2"
        onMouseLeave={() => setHoverValue(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const isSelected = star <= activeValue;
          const isChecked = value === star;

          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={isChecked}
              aria-label={`${star} bintang - ${RATING_LABELS[star]}`}
              disabled={disabled}
              onMouseEnter={() => !disabled && setHoverValue(star)}
              onClick={() => !disabled && onChange?.(star)}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border transition-all focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none cursor-pointer",
                isSelected
                  ? "border-star/40 bg-warning-50 text-star"
                  : "border-border bg-surface text-ink-muted hover:border-star/40 hover:bg-warning-50/50",
                disabled && "cursor-not-allowed opacity-60",
              )}
            >
              <Star
                className={cn(
                  "h-5 w-5 transition-transform",
                  isSelected ? "fill-star text-star scale-105" : "fill-none",
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}

        {activeValue > 0 && (
          <span className="ml-1 text-body-sm font-medium text-ink-soft">
            {RATING_LABELS[activeValue]} ({activeValue}/5)
          </span>
        )}
      </div>

      {error && (
        <p role="alert" className="text-caption font-medium text-danger-600">
          {error}
        </p>
      )}
    </div>
  );
}
