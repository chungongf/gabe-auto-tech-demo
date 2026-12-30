export type FieldErrors = Record<string, string>;

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function validateName(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Enter your name.";
  if (trimmed.length < 2) return "Name must be at least 2 characters.";
  return undefined;
}

export function validatePhone(value: string): string | undefined {
  const digits = digitsOnly(value);
  if (!digits) return "Enter a phone number.";
  if (digits.length === 11 && digits.startsWith("1")) return undefined;
  if (digits.length === 10) return undefined;
  return "Enter a 10-digit phone number.";
}

export function validateEmailOptional(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  return ok ? undefined : "Enter a valid email address, or leave this blank.";
}

export function validateRequired(value: string, label: string): string | undefined {
  if (!value.trim()) return `Enter ${label}.`;
  return undefined;
}

export function validateVehicle(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Enter the vehicle year, make, and model.";
  if (trimmed.length < 4) return "Include year, make, and model.";
  return undefined;
}

export function validateProblem(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Describe the problem or service needed.";
  if (trimmed.length < 8) return "Add a little more detail about the concern.";
  return undefined;
}
