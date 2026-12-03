import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { useAuth } from "../../auth";
import { useNotifications } from "../hooks/useNotifications";
import { useMarkNotificationAsRead } from "../hooks/useMarkNotificationAsRead";
import { useMarkAllNotificationsAsRead } from "../hooks/useMarkAllNotificationsAsRead";
import { NotificationDropdown } from "./NotificationDropdown";
import { cn } from "../../../utils/cn";

export function NotificationBell({ className }) {
  const { isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [page, setPage] = useState(1);
  const containerRef = useRef(null);

  const { data, isLoading, isFetching, isError, refetch } = useNotifications({
    page,
    limit: 10,
    enabled: isAuthenticated,
  });

  const markAsReadMutation = useMarkNotificationAsRead();
  const markAllAsReadMutation = useMarkAllNotificationsAsRead();

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isAuthenticated) {
    return null;
  }

  const notifications = data?.notifications ?? [];
  const meta = data?.meta ?? {
    page,
    limit: 10,
    total: 0,
    totalPages: 1,
    unreadCount: 0,
  };
  const unreadCount = meta.unreadCount ?? 0;

  const ariaLabel =
    unreadCount > 0
      ? `Notifikasi, ${unreadCount} belum dibaca`
      : "Notifikasi";

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        setPage(1);
      }
      return next;
    });
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={handleToggle}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={cn(
          "relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:bg-canvas focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none cursor-pointer",
          isOpen && "border-primary-600 bg-primary-50",
        )}
      >
        <Bell className="h-4 w-4 text-primary-600" aria-hidden="true" />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary-600 px-1 text-[11px] font-semibold text-surface tabular"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <NotificationDropdown
          notifications={notifications}
          meta={meta}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          onRetry={refetch}
          onMarkAsRead={(id) => markAsReadMutation.mutate(id)}
          markingId={
            markAsReadMutation.isPending ? markAsReadMutation.variables : null
          }
          onMarkAllAsRead={() => markAllAsReadMutation.mutate()}
          isMarkingAll={markAllAsReadMutation.isPending}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
