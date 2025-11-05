import React, { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { authRoutes } from "./AuthRoute";
import { dashboardRoutes } from "./DashboardRoute";
import { PageLoader } from "../Components/Elements/Common/Loading";
import "../Resources/index.css";

const LandingPage = lazy(() => import("../Pages/Main/LandingPage"));
const EditProfilePage = lazy(() => import("../Pages/Profile/EditProfilePage"));
const NotFound = lazy(() => import("../Pages/Common/404"));
const TourPage = lazy(() => import("../Pages/Main/TourPage"));
const TourDetailPage = lazy(() => import("../Pages/Main/TourDetailPage"));
const DestinationPage = lazy(() => import("../Pages/Main/DestinationPage"));
const DestinationDetailPage = lazy(() =>
  import("../Pages/Main/DestinationDetailPage")
);

const RootErrorBoundary = () => (
  <div className="flex items-center justify-center min-h-screen bg-red-50">
    <div className="text-center p-8">
      <h1 className="text-2xl font-bold text-red-600 mb-4">
        Terjadi Kesalahan
      </h1>
      <p className="text-red-500 mb-4">
        Aplikasi mengalami kesalahan yang tidak terduga
      </p>
      <button
        onClick={() => window.location.reload()}
        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
      >
        Muat Ulang Halaman
      </button>
    </div>
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<PageLoader message="Memuat halaman..." />}>
        <LandingPage />
      </Suspense>
    ),
  },
  {
    path: "/profile",
    element: (
      <Suspense fallback={<PageLoader message="Memuat halaman..." />}>
        <EditProfilePage />
      </Suspense>
    ),
  },
  {
    path: "/tour",
    element: (
      <Suspense fallback={<PageLoader message="Memuat halaman..." />}>
        <TourPage />
      </Suspense>
    ),
  },
  {
    path: "/tour/:id",
    element: (
      <Suspense fallback={<PageLoader message="Memuat halaman..." />}>
        <TourDetailPage />
      </Suspense>
    ),
  },
  {
    path: "/destination",
    element: (
      <Suspense fallback={<PageLoader message="Memuat halaman..." />}>
        <DestinationPage />
      </Suspense>
    ),
  },
  {
    path: "/destination/:id",
    element: (
      <Suspense fallback={<PageLoader message="Memuat halaman..." />}>
        <DestinationDetailPage />
      </Suspense>
    ),
  },
  ...authRoutes,
  ...dashboardRoutes,
  {
    path: "*",
    element: (
      <Suspense fallback={<PageLoader message="Memuat halaman..." />}>
        <NotFound />
      </Suspense>
    ),
    errorElement: <RootErrorBoundary />,
  },
]);

const App = () => (
  <StrictMode>
    <RouterProvider
      router={router}
      fallbackElement={<PageLoader message="Memuat aplikasi..." />}
    />
  </StrictMode>
);

createRoot(document.getElementById("root")).render(<App />);

export default App;
