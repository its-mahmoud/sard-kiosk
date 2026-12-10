export function latinDigits(input: string) {
  return input.replace(/[٠-٩۰-۹]/g, (c) =>
    String(c.charCodeAt(0) - (c >= "۰" ? 1776 : 1632)),
  );
}
/** Store one canonical local mobile format so 059 / +970 / +972 cannot bypass deduplication. */
export function normalizePhone(input: string) {
  let s = latinDigits(input).replace(/[\s()-]/g, "");
  s = s.replace(/^00/, "+");
  s = s.replace(/^\+(970|972)/, "0");
  return /^05\d{8}$/.test(s) ? s : null;
}
export function validName(input: string) {
  return (
    /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]{1,69}$/u.test(input.trim()) &&
    input.trim().length >= 2
  );
}
export function maskPhone(phone: string) {
  return phone.slice(0, 3) + "••••" + phone.slice(-3);
}
