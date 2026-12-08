import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ApiError, type FieldErrors } from "../api";
import { useAuth } from "../AuthContext";
import { validateRegister } from "../validation";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    const clientErrors = validateRegister(name, email, password);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;
    setSubmitting(true);
    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      if (err instanceof ApiError && Object.keys(err.fieldErrors).length > 0) {
        setErrors(err.fieldErrors);
      } else {
        setFormError(err instanceof Error ? err.message : "Etwas ist schiefgelaufen.");
      }
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <main>
      <h1>Registrieren</h1>
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </label>
        {errors.name && <p className="error">{errors.name}</p>}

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
            autoComplete="new-password"
          />
        </label>
        {errors.password && <p className="error">{errors.password}</p>}

        {formError && <p className="error">{formError}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? "Wird gespeichert …" : "Registrieren"}
        </button>
      </form>
      <p>
        Schon ein Konto? <Link to="/login">Anmelden</Link>
      </p>
    </main>
  );
}
