import React, { lazy, Suspense } from "react";
import ProtectedRoute from "./ProtectedRoute";
import { PageLoader } from "../Components/Elements/Common/Loading";

const Dashboard = lazy(() => import("../Pages/Dashboard/Dashboard"));
const DashboardProfile = lazy(() =>
  import("../Pages/Dashboard/Profile/DashboardProfile")
);
const DashboardUser = lazy(() =>
  import("../Pages/Dashboard/User/DashboardUser")
);
const DashboardDetailUser = lazy(() =>
  import("../Pages/Dashboard/User/DashboardDetailUser")
);

const AdminDashboard = lazy(() =>
  import("../Pages/Dashboard/Pengelola/DashboardPengelola")
);
const DestinationsPage = lazy(() =>
  import("../Pages/Dashboard/Pengelola/DestinationsPage")
);
const CreateDestination = lazy(() =>
  import("../Pages/Dashboard/Pengelola/CreateDestination")
);
const EditDestination = lazy(() =>
  import("../Pages/Dashboard/Pengelola/EditDestination")
);
const ViewDestination = lazy(() =>
  import("../Pages/Dashboard/Pengelola/ViewDestination")
);
const ViewPackage = lazy(() =>
  import("../Pages/Dashboard/Pengelola/ViewPackage")
);

const createProtectedRoute = (Component, allowedRoles = ["Admin"]) => {
  const WrappedComponent = Component;
  return (
    <Suspense fallback={<PageLoader message="Memuat halaman..." />}>
      <ProtectedRoute allowedRoles={allowedRoles}>
        <WrappedComponent />
      </ProtectedRoute>
    </Suspense>
  );
};

export const dashboardRoutes = [
  {
    path: "/dashboard",
    element: createProtectedRoute(Dashboard, ["Admin"]),
  },
  {
    path: "/dashboard/profile",
    element: createProtectedRoute(DashboardProfile, ["Admin"]),
  },
  {
    path: "/dashboard/users",
    element: createProtectedRoute(DashboardUser, ["Admin"]),
  },
  {
    path: "/dashboard/users/:id",
    element: createProtectedRoute(DashboardDetailUser, ["Admin"]),
  },
  {
    path: "/DashboardPengelola",
    element: createProtectedRoute(AdminDashboard, ["Pengelola Wisata"]),
  },
  {
    path: "/DashboardPengelola/destinations",
    element: createProtectedRoute(DestinationsPage, ["Pengelola Wisata"]),
  },
  {
    path: "/DashboardPengelola/destinations/create",
    element: createProtectedRoute(CreateDestination, ["Pengelola Wisata"]),
  },
  {
    path: "/DashboardPengelola/destinations/edit/:id",
    element: createProtectedRoute(EditDestination, ["Pengelola Wisata"]),
  },
  {
    path: "/DashboardPengelola/destinations/view/:id",
    element: createProtectedRoute(ViewDestination, ["Pengelola Wisata"]),
  },
  {
    path: "/DashboardPengelola/package/view/:id",
    element: createProtectedRoute(ViewPackage, ["Pengelola Wisata"]),
  },
];
