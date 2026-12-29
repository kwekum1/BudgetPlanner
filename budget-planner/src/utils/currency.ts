export function toCurrency(value: number | string): string | number | string {
  if (typeof value !== "number") {
    return value;
  }
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2
  });
  return formatter.format(value);
}

export function VerifyFloat(CaptureNumber: string): number {
  if (Number.isNaN(Number.parseFloat(CaptureNumber))) return 0;
  return Number.parseFloat(CaptureNumber);
}
