import { formatDateTime } from "../../../utils/formatDate";
import { cn } from "../../../utils/cn";

export function NotificationItem({ notification, onMarkAsRead, isMarking }) {
  const isUnread = !notification.isRead;
  const content = (
    <div className="flex items-start gap-3">
      <span
        className={cn(
          "mt-1.5 h-2 w-2 shrink-0 rounded-full",
          isUnread ? "bg-primary-600" : "bg-transparent",
        )}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1 space-y-1">
        <p
          className={cn(
            "text-body-sm leading-snug break-words",
            isUnread ? "font-semibold text-ink" : "font-normal text-ink-soft",
          )}
        >
          {notification.pesan}
        </p>
        <p className="text-caption text-ink-muted">
          {formatDateTime(notification.createdAt)}
        </p>
      </div>
    </div>
  );

  if (isUnread) {
    return (
      <button
        type="button"
        disabled={isMarking}
        onClick={() => onMarkAsRead(notification.id)}
        className={cn(
          "w-full rounded-xl border border-primary-100 bg-primary-50 px-3 py-2.5 text-left transition-colors hover:bg-primary-100/70 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none cursor-pointer",
          isMarking && "cursor-not-allowed opacity-60",
        )}
        aria-label={`Tandai dibaca: ${notification.pesan}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className="rounded-xl border border-transparent bg-surface px-3 py-2.5">
      {content}
    </div>
  );
}
