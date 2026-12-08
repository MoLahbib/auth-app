import type { FieldErrors } from "./api";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validateEmail(email: string): string | undefined {
  if (!email.trim()) return "Bitte gib deine E-Mail-Adresse ein.";
  if (!EMAIL_PATTERN.test(email.trim())) return "Bitte gib eine gültige E-Mail-Adresse ein.";
}
export function validateRegister(name: string, email: string, password: string): FieldErrors {
  const errors: FieldErrors = {};
  if (!name.trim()) errors.name = "Bitte gib deinen Namen ein.";
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  if (!password) errors.password = "Bitte gib ein Passwort ein.";
  else if (password.length < 8) errors.password = "Das Passwort muss mindestens 8 Zeichen lang sein.";
  return errors;
}
export function validateLogin(email: string, password: string): FieldErrors {
  const errors: FieldErrors = {};
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  if (!password) errors.password = "Bitte gib dein Passwort ein.";
  return errors;
}
