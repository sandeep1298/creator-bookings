export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/** Indian mobile number as in the design ("+91 98765 43210"): 10 digits after an optional +91. */
export function phoneDigits(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length > 10 && digits.startsWith("91") ? digits.slice(2) : digits;
}

export function isValidPhone(value: string) {
  return /^[6-9]\d{9}$/.test(phoneDigits(value));
}

/** "+91 98765 43210" */
export function formatPhone(value: string) {
  const d = phoneDigits(value);
  return `+91 ${d.slice(0, 5)} ${d.slice(5, 10)}`.trim();
}

/** Design rule: "Password must be 8+ characters and include a letter, a number, and a symbol." */
export function isStrongPassword(value: string) {
  return value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9]/.test(value);
}
