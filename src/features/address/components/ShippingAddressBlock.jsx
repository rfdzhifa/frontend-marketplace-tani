import {
  formatAddressRegionLine,
  resolveOrderAddress,
} from "../utils/formatAddress";

export function ShippingAddressBlock({ order, address: addressProp }) {
  const address = addressProp || resolveOrderAddress(order);

  if (!address) {
    return (
      <p className="text-body-sm text-ink-muted">
        Alamat pengiriman tidak tersedia.
      </p>
    );
  }

  const regionLine = formatAddressRegionLine(address);

  if (!address.fullAddress && !regionLine && address.legacyText) {
    return (
      <p className="text-body-sm text-ink-soft whitespace-pre-line">
        {address.legacyText}
      </p>
    );
  }

  return (
    <div className="text-body-sm space-y-1">
      {address.fullAddress && (
        <p className="text-ink whitespace-pre-line">{address.fullAddress}</p>
      )}
      {regionLine && <p className="text-ink-soft">{regionLine}</p>}
    </div>
  );
}
