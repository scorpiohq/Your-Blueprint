/**
 * Blueprint delivery URL — `/blueprint/[publicId]`.
 * Legacy `/report/[id]` and `/gouti/report/[id]` redirect here.
 */
export function blueprintPath(publicId: string) {
  return `/blueprint/${encodeURIComponent(publicId)}`;
}

export function reportPathForSubmission(publicId: string) {
  return blueprintPath(publicId);
}

/** @deprecated Use blueprintPath */
export function craftReportPath(publicId: string) {
  return blueprintPath(publicId);
}

/** @deprecated Use blueprintPath */
export function liveReportPath(publicId: string) {
  return blueprintPath(publicId);
}

export function isCraftReportEnabled() {
  const flag = process.env.NEXT_PUBLIC_CRAFT_REPORT;
  if (flag === "1") return true;
  if (flag === "0") return false;
  return process.env.NODE_ENV === "development";
}

/**
 * Form2 craft trials: skip payment and mark paid + generate.
 * Live `/form` never sends skipPayment — reconnect later by turning this off.
 * - `NEXT_PUBLIC_CRAFT_SKIP_PAYMENT=1` — always allow skip
 * - `NEXT_PUBLIC_CRAFT_SKIP_PAYMENT=0` — never allow skip
 * - unset — allow skip in development only
 */
export function isCraftSkipPaymentEnabled() {
  const flag = process.env.NEXT_PUBLIC_CRAFT_SKIP_PAYMENT;
  if (flag === "1") return true;
  if (flag === "0") return false;
  return process.env.NODE_ENV === "development";
}