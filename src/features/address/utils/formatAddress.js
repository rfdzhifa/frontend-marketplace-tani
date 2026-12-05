export function formatRtRw(rt, rw) {
  if (!rt && !rw) {
    return null;
  }
  return `RT ${rt || "-"} / RW ${rw || "-"}`;
}

export function resolveOrderAddress(order) {
  if (!order) {
    return null;
  }

  const structuredCandidate =
    order.shippingAddress ||
    order.address ||
    (order.alamatPengiriman && typeof order.alamatPengiriman === "object"
      ? order.alamatPengiriman
      : null) ||
    order;

  const fullAddress =
    structuredCandidate.fullAddress || structuredCandidate.alamatLengkap || "";
  const villageName =
    structuredCandidate.villageName || structuredCandidate.kelurahan || "";
  const districtName =
    structuredCandidate.districtName || structuredCandidate.kecamatan || "";
  const regencyName =
    structuredCandidate.regencyName || structuredCandidate.kabupatenKota || "";
  const provinceName =
    structuredCandidate.provinceName || structuredCandidate.provinsi || "";
  const postalCode =
    structuredCandidate.postalCode || structuredCandidate.kodePos || "";
  const rt = structuredCandidate.rt || "";
  const rw = structuredCandidate.rw || "";

  const hasStructured = Boolean(
    fullAddress ||
      provinceName ||
      regencyName ||
      districtName ||
      villageName ||
      postalCode,
  );

  const legacyText =
    typeof order.alamatPengiriman === "string"
      ? order.alamatPengiriman
      : typeof order.alamatFormatted === "string"
        ? order.alamatFormatted
        : "";

  const phone =
    structuredCandidate.phone ||
    structuredCandidate.noTeleponPenerima ||
    order.noTelepon ||
    order.buyer?.noTelepon ||
    "";

  if (hasStructured) {
    return {
      recipientName: structuredCandidate.recipientName || order.namaPenerima || "",
      phone,
      fullAddress,
      rt,
      rw,
      villageName,
      districtName,
      regencyName,
      provinceName,
      postalCode,
      legacyText,
    };
  }

  if (legacyText) {
    return {
      recipientName: order.namaPenerima || "",
      phone,
      fullAddress: "",
      rt: "",
      rw: "",
      villageName: "",
      districtName: "",
      regencyName: "",
      provinceName: "",
      postalCode: "",
      legacyText,
    };
  }

  return null;
}

export function formatAddressRegionLine(address) {
  if (!address) {
    return "";
  }

  const rtRw = formatRtRw(address.rt, address.rw);
  return [
    rtRw,
    address.villageName,
    address.districtName,
    address.regencyName,
    address.provinceName,
    address.postalCode,
  ]
    .filter(Boolean)
    .join(", ");
}

export function formatShortDestination(order) {
  const address = resolveOrderAddress(order);
  if (!address) {
    return "";
  }

  const parts = [
    address.districtName || address.villageName,
    address.regencyName || address.provinceName,
  ].filter(Boolean);

  if (parts.length > 0) {
    return parts.join(", ");
  }

  return address.legacyText || "";
}
