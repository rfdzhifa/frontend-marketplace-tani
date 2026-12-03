import { BellOff, CheckCheck, ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
import { NotificationItem } from "./NotificationItem";
import { cn } from "../../../utils/cn";

function NotificationSkeleton() {
  return (
    <div className="space-y-2 p-3" aria-label="Memuat notifikasi">
      {[1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="animate-pulse rounded-xl border border-border bg-canvas/60 p-3"
        >
          <div className="flex items-start gap-3">
            <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-border" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-4/5 rounded-full bg-border" />
              <div className="h-3 w-1/3 rounded-full bg-border" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function NotificationDropdown({
  notifications,
  meta,
  isLoading,
  isFetching,
  isError,
  onRetry,
  onMarkAsRead,
  markingId,
  onMarkAllAsRead,
  isMarkingAll,
  onPageChange,
}) {
  const unreadCount = meta?.unreadCount ?? 0;
  const page = meta?.page ?? 1;
  const totalPages = meta?.totalPages ?? 1;

  return (
    <div
      role="region"
      aria-label="Daftar notifikasi"
      className="absolute right-0 top-full z-50 mt-2 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-border bg-surface shadow-overlay sm:w-96"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <h2 className="text-body-sm font-semibold text-ink">Notifikasi</h2>
          {unreadCount > 0 && (
            <span className="inline-flex items-center rounded-full bg-primary-100 px-2 py-0.5 text-caption font-semibold text-primary-800 tabular">
              {unreadCount} baru
            </span>
          )}
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            disabled={isMarkingAll || isFetching}
            onClick={onMarkAllAsRead}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-caption font-semibold text-primary-600 transition-colors hover:bg-primary-50 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none cursor-pointer",
              (isMarkingAll || isFetching) && "cursor-not-allowed opacity-50",
            )}
          >
            <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isMarkingAll ? "Memproses..." : "Tandai semua dibaca"}</span>
          </button>
        )}
      </div>

      {/* Body */}
      <div className="max-h-96 overflow-y-auto">
        {isLoading ? (
          <NotificationSkeleton />
        ) : isError ? (
          <div className="flex flex-col items-center justify-center gap-3 px-4 py-8 text-center">
            <p className="text-body-sm text-ink-soft">
              Gagal memuat notifikasi.
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5 text-body-sm font-medium text-ink transition-colors hover:bg-canvas focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Coba lagi</span>
            </button>
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink-muted">
              <BellOff className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-body-sm text-ink-muted">Belum ada notifikasi.</p>
          </div>
        ) : (
          <div className="space-y-1.5 p-2.5">
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkAsRead={onMarkAsRead}
                isMarking={markingId === notification.id || isMarkingAll}
              />
            ))}
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      {!isLoading && !isError && totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-border bg-canvas/50 px-4 py-2.5">
          <button
            type="button"
            disabled={page <= 1 || isFetching}
            onClick={() => onPageChange(page - 1)}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-caption font-medium text-ink transition-colors hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>

          <span className="text-caption text-ink-muted tabular">
            Hal {page} dari {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages || isFetching}
            onClick={() => onPageChange(page + 1)}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-caption font-medium text-ink transition-colors hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none cursor-pointer"
          >
            <span>Berikutnya</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
