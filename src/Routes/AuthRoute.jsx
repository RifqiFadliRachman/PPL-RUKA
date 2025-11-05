import React, { lazy, Suspense } from "react";
import { PageLoader } from "../Components/Elements/Common/Loading";

const Login = lazy(() => import("../Pages/Auth/LoginPage"));
const Register = lazy(() => import("../Pages/Auth/RegisterPage"));
const ForgotPassword = lazy(() => import("../Pages/Auth/ForgotPasswordPage"));
const ResetPassword = lazy(() => import("../Pages/Auth/ResetPasswordPage"));
const Logout = lazy(() => import("../Pages/Auth/LogoutPage"));
const GoogleCallback = lazy(() => import("../Pages/Auth/GoogleCallbackPage"));
const OTP = lazy(() => import("../Pages/Auth/OTPPage"));
const RegisterDriverPage = lazy(() =>
  import("../Pages/Auth/RegisterDriverPage")
);
const RegisterPengelolaPage = lazy(() =>
  import("../Pages/Auth/RegisterPengelolaPage")
);

const createAuthRoute = (Component) => {
  const WrappedComponent = Component;
  return (
    <Suspense fallback={<PageLoader message="Memuat halaman..." />}>
      <WrappedComponent />
    </Suspense>
  );
};

export const authRoutes = [
  {
    path: "/login",
    element: createAuthRoute(Login),
  },
  {
    path: "/register",
    element: createAuthRoute(Register),
  },
  {
    path: "/forgot-password",
    element: createAuthRoute(ForgotPassword),
  },
  {
    path: "/auth/verify-token",
    element: createAuthRoute(OTP),
  },
  {
    path: "/auth/reset-password",
    element: createAuthRoute(ResetPassword),
  },
  {
    path: "/logout",
    element: createAuthRoute(Logout),
  },
  {
    path: "/auth/callback",
    element: createAuthRoute(GoogleCallback),
  },
  {
    path: "/register/driver",
    element: createAuthRoute(RegisterDriverPage),
  },
  {
    path: "/register/pengelola",
    element: createAuthRoute(RegisterPengelolaPage),
  },
];
