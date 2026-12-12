import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../hooks/useCart";
import { ROUTES } from "../../../constants/routes";

export function CartNavLink() {
  const { data } = useCart();
  const totalItems = data?.totalItems || 0;

  const ariaLabel =
    totalItems > 0
      ? `Keranjang belanja, ${totalItems} produk`
      : "Keranjang belanja";

  return (
    <Link
      to={ROUTES.CART}
      aria-label={ariaLabel}
      className="border-border bg-surface text-ink hover:bg-canvas relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2"
    >
      <ShoppingCart className="h-4 w-4 text-primary-600" aria-hidden="true" />
      {totalItems > 0 && (
        <span
          className="bg-primary-600 text-surface absolute -top-1 -right-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[11px] font-semibold tabular"
          aria-hidden="true"
        >
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </Link>
  );
}

