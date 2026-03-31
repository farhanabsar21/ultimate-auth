import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuthStore } from "../auth/auth.store";

export function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const token = useMemo(() => searchParams.get("token") || "", [searchParams]);

  const { verifyEmail, error, clearError } = useAuthStore();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    async function run() {
      if (!token) {
        setStatus("error");
        return;
      }

      clearError();

      try {
        await verifyEmail(token);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    }

    void run();
  }, [token, verifyEmail, clearError]);

  return (
    <div>
      <h1>Verify Email</h1>

      {status === "idle" && <p>Verifying your email...</p>}
      {status === "success" && (
        <p>
          Email verified successfully. <Link to="/login">Go to login</Link>
        </p>
      )}
      {status === "error" && <p>{error || "Verification failed"}</p>}
    </div>
  );
}
