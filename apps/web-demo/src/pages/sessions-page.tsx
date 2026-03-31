import { useEffect, useState } from "react";
import {
  getSessionsRequest,
  revokeOtherSessionsRequest,
  revokeSessionRequest,
  type SessionItem,
} from "../api/session.api";

export function SessionsPage() {
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadSessions() {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getSessionsRequest();
      setSessions(response.data.sessions);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load sessions");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleRevoke(sessionId: string) {
    try {
      await revokeSessionRequest(sessionId);
      await loadSessions();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to revoke session");
    }
  }

  async function handleRevokeOthers() {
    try {
      await revokeOtherSessionsRequest();
      await loadSessions();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to revoke other sessions",
      );
    }
  }

  useEffect(() => {
    void loadSessions();
  }, []);

  if (isLoading) {
    return <p>Loading sessions...</p>;
  }

  return (
    <div>
      <h1>Sessions</h1>

      <button onClick={handleRevokeOthers} style={{ marginBottom: 16 }}>
        Revoke Other Sessions
      </button>

      {error && <p>{error}</p>}

      {sessions.length === 0 ? (
        <p>No sessions found.</p>
      ) : (
        <div>
          {sessions.map((session) => (
            <div
              key={session.id}
              style={{
                border: "1px solid #ddd",
                padding: 12,
                marginBottom: 12,
                borderRadius: 8,
              }}
            >
              <p>
                <strong>ID:</strong> {session.id}
              </p>
              <p>
                <strong>User Agent:</strong> {session.userAgent || "Unknown"}
              </p>
              <p>
                <strong>IP:</strong> {session.ipAddress || "Unknown"}
              </p>
              <p>
                <strong>Current:</strong> {session.isCurrent ? "Yes" : "No"}
              </p>
              <p>
                <strong>Revoked:</strong> {session.isRevoked ? "Yes" : "No"}
              </p>
              <p>
                <strong>Created:</strong>{" "}
                {new Date(session.createdAt).toLocaleString()}
              </p>

              {!session.isCurrent && !session.isRevoked && (
                <button onClick={() => handleRevoke(session.id)}>
                  Revoke Session
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
