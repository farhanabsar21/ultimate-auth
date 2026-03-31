import { useEffect, useState } from "react";
import {
  deactivateUserRequest,
  getUsersRequest,
  type AdminUser,
} from "../api/users.api";

export function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadUsers() {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getUsersRequest();
      setUsers(response.data.users);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load users");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDeactivate(userId: string) {
    try {
      await deactivateUserRequest(userId);
      await loadUsers();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to deactivate user",
      );
    }
  }

  useEffect(() => {
    void loadUsers();
  }, []);

  if (isLoading) {
    return <p>Loading users...</p>;
  }

  return (
    <div>
      <h1>Admin Users</h1>

      {error && <p>{error}</p>}

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <div>
          {users.map((user) => (
            <div
              key={user.id}
              style={{
                border: "1px solid #ddd",
                padding: 12,
                marginBottom: 12,
                borderRadius: 8,
              }}
            >
              <p>
                <strong>Name:</strong> {user.name}
              </p>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Active:</strong> {user.isActive ? "Yes" : "No"}
              </p>
              <p>
                <strong>Verified:</strong> {user.isEmailVerified ? "Yes" : "No"}
              </p>
              <p>
                <strong>Roles:</strong> {user.roles.join(", ") || "None"}
              </p>

              {user.isActive && (
                <button onClick={() => handleDeactivate(user.id)}>
                  Deactivate User
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
