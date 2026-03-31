import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../auth/auth.store";

export function AppLayout() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, isLoading } = useAuthStore();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
          paddingBottom: 12,
          borderBottom: "1px solid #ddd",
        }}
      >
        <div>
          <Link to="/" style={{ fontWeight: 700, marginRight: 16 }}>
            Ultimate Auth
          </Link>

          {isAuthenticated && (
            <>
              <Link to="/dashboard" style={{ marginRight: 12 }}>
                Dashboard
              </Link>
              <Link to="/sessions" style={{ marginRight: 12 }}>
                Sessions
              </Link>
              {user?.roles?.includes("admin") && (
                <Link to="/admin/users">Admin Users</Link>
              )}
            </>
          )}
        </div>

        <div>
          {isAuthenticated ? (
            <>
              <span style={{ marginRight: 12 }}>{user?.email}</span>
              <button onClick={handleLogout} disabled={isLoading}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ marginRight: 12 }}>
                Login
              </Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
