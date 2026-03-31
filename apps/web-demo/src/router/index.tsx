import { createBrowserRouter } from "react-router-dom";
import { LoginPage } from "../pages/login-page";
import { RegisterPage } from "../pages/register-page";
import { ForgotPasswordPage } from "../pages/forgot-password-page";
import { ResetPasswordPage } from "../pages/reset-password-page";
import { VerifyEmailPage } from "../pages/verify-email-page";
import { DashboardPage } from "../pages/dashboard-page";
import { SessionsPage } from "../pages/sessions-page";
import { AdminUsersPage } from "../pages/admin-users-page";
import { ProtectedRoute } from "../auth/protected-route";
import { GuestRoute } from "../auth/guest-route";
import { RoleGuard } from "../auth/role-guard";
import { AppLayout } from "../components/app-layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: (
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        ),
      },
      {
        path: "/login",
        element: (
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        ),
      },
      {
        path: "/register",
        element: (
          <GuestRoute>
            <RegisterPage />
          </GuestRoute>
        ),
      },
      {
        path: "/forgot-password",
        element: (
          <GuestRoute>
            <ForgotPasswordPage />
          </GuestRoute>
        ),
      },
      {
        path: "/reset-password",
        element: (
          <GuestRoute>
            <ResetPasswordPage />
          </GuestRoute>
        ),
      },
      {
        path: "/verify-email",
        element: <VerifyEmailPage />,
      },
      {
        path: "/dashboard",
        element: (
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/sessions",
        element: (
          <ProtectedRoute>
            <SessionsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/admin/users",
        element: (
          <RoleGuard allowedRoles={["admin"]}>
            <AdminUsersPage />
          </RoleGuard>
        ),
      },
    ],
  },
]);
