import { type FormEvent, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuthStore } from "../auth/auth.store";

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = useMemo(() => searchParams.get("token") || "", [searchParams]);

  const { resetPassword, isLoading, error, clearError } = useAuthStore();
  const [newPassword, setNewPassword] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    clearError();

    try {
      await resetPassword({ token, newPassword });
      alert("Password reset successful. Please log in.");
      navigate("/login");
    } catch {}
  }

  return (
    <div>
      <h1>Reset Password</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="New password"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button type="submit" disabled={isLoading || !token}>
          {isLoading ? "Resetting..." : "Reset password"}
        </button>
      </form>

      {!token && <p>Missing reset token.</p>}
      {error && <p>{error}</p>}
    </div>
  );
}
