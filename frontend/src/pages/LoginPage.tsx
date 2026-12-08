import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { FieldErrors } from "../api";
import { useAuth } from "../AuthContext";
import { validateLogin } from "../validation";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    const clientErrors = validateLogin(email, password);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Etwas ist schiefgelaufen.");
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <main>
      <h1>Anmelden</h1>
      <form onSubmit={handleSubmit} noValidate>
        <label>
          E-Mail
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </label>
        {errors.email && <p className="error">{errors.email}</p>}

        <label>
          Passwort
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </label>
        {errors.password && <p className="error">{errors.password}</p>}
        {formError && <p className="error">{formError}</p>}
        <button type="submit" disabled={submitting}>
          {submitting ? "Wird angemeldet …" : "Anmelden"}
        </button>
      </form>
      <p>
        Noch kein Konto? <Link to="/register">Registrieren</Link>
      </p>
    </main>
  );
}
