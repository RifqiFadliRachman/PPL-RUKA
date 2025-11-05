import React from "react";
import { Link, useLocation } from "react-router";
import { Package, Map, Users, X, LogOut } from "lucide-react";

const Sidebar = ({
  userName = "Sudut Bandung",
  onNavigate,
  onClose,
  menuItems: customMenuItems,
  onLogout,
}) => {
  const location = useLocation();

  const menuItems = customMenuItems || [
    {
      path: "/dashboard/tours",
      label: "Paket Wisata",
      icon: Package,
    },
    {
      path: "/dashboard/destinations",
      label: "Destinasi",
      icon: Map,
    },
    {
      path: "/dashboard/users",
      label: "Manajemen Pengguna",
      icon: Users,
    },
  ];

  const isActive = (path) => {
    if (!path) return false;

    // Special handling for DashboardPengelola root path
    if (path === "/DashboardPengelola") {
      // Active if exactly "/DashboardPengelola" or starts with "/DashboardPengelola/package"
      // But NOT active if on destinations page
      return (
        location.pathname === "/DashboardPengelola" ||
        location.pathname.startsWith("/DashboardPengelola/package")
      );
    }

    // For DashboardPengelola/destinations path
    if (path === "/DashboardPengelola/destinations") {
      return location.pathname.startsWith("/DashboardPengelola/destinations");
    }

    // For other paths, use startsWith
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="flex min-h-screen w-60 flex-col rounded-br-[32px] bg-white px-6 py-8 shadow-[2px_0_8px_rgba(0,0,0,0.05)] relative">
      {/* Close Button for Mobile - Inside Sidebar */}
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
          aria-label="Close Menu"
        >
          <X size={24} className="text-gray-600" />
        </button>
      )}

      <div className="flex items-center gap-3">
        <img src="/images/LOGO.svg" alt="Sudut Bandung" className="h-9 w-9" />
        <p className="text-lg font-semibold text-[#3F3E53]">{userName}</p>
      </div>

      <nav className="mt-10 flex-1">
        <ul className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const active = item.path ? isActive(item.path) : false;
            // Use path if available, otherwise use label + index for unique key
            const key = item.path || `${item.label}-${index}`;

            return (
              <li key={key}>
                {item.onClick ? (
                  <button
                    type="button"
                    onClick={() => {
                      item.onClick();
                      if (onNavigate) onNavigate();
                    }}
                    className={`w-full text-left flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors text-[#585858] hover:bg-[#F5F7FF]`}
                  >
                    <Icon size={18} className="text-[#8C8A9E]" />
                    {item.label}
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    onClick={onNavigate}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#4F6AC7] text-white"
                        : "text-[#585858] hover:bg-[#F5F7FF]"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={active ? "text-white" : "text-[#8C8A9E]"}
                    />
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
          {!customMenuItems && onLogout && (
            <li key="logout-default">
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  if (onNavigate) onNavigate();
                }}
                className="w-full text-left flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors text-[#585858] hover:bg-[#F5F7FF]"
              >
                <LogOut size={18} className="text-[#8C8A9E]" />
                Log Out
              </button>
            </li>
          )}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
