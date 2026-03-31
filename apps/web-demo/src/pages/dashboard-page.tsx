import { useAuthStore } from "../auth/auth.store";

export function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <div>
      <h1>Dashboard</h1>

      <p>Welcome, {user?.name}</p>
      <p>Email: {user?.email}</p>
      <p>Verified: {user?.isEmailVerified ? "Yes" : "No"}</p>
      <p>Roles: {user?.roles.join(", ") || "None"}</p>
      <p>Permissions: {user?.permissions.join(", ") || "None"}</p>
    </div>
  );
}
