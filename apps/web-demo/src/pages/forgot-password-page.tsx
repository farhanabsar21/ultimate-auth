import { useState, type FormEvent } from "react";
import { useAuthStore } from "../auth/auth.store";

export function ForgotPasswordPage() {
  const { forgotPassword, isLoading, error, clearError } = useAuthStore();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    clearError();

    try {
      await forgotPassword({ email });
      setSubmitted(true);
    } catch {}
  }

  return (
    <div>
      <h1>Forgot Password</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Sending..." : "Send reset link"}
        </button>
      </form>

      {submitted && <p>If the account exists, a reset email has been sent.</p>}
      {error && <p>{error}</p>}
    </div>
  );
}
