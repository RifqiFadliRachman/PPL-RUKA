import React from "react";
import { useNavigate } from "react-router";
import { LogOut, User, LayoutDashboard } from "lucide-react";

const MobileProfileMenu = ({
  user,
  showDashboard = false,
  dashboardPath = "/dashboard",
  dashboardLabel = "Dashboard",
  onLogout,
  onNavigate,
}) => {
  const navigate = useNavigate();

  const getInitials = (name) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  const handleNavigation = (path) => {
    navigate(path);
    if (onNavigate) onNavigate();
  };

  const handleLogoutClick = () => {
    if (onNavigate) onNavigate();
    onLogout();
  };

  return (
    <div className="space-y-2 pt-4 border-t border-gray-200">
      <div className="px-4 py-3 bg-gray-50 rounded-lg flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden flex-shrink-0">
          {user?.photo_profile_url && user.photo_profile !== "default.png" ? (
            <img
              src={user.photo_profile_url}
              alt={user.fullname}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-white text-sm font-semibold">
              {getInitials(user?.fullname)}
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-gray-900 text-sm line-clamp-1">
            {user?.fullname}
          </p>
          <p className="text-xs text-gray-500">{user?.role?.name}</p>
        </div>
      </div>

      {showDashboard && (
        <button
          onClick={() => handleNavigation(dashboardPath)}
          className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition-all duration-300 hover:translate-x-2 flex items-center gap-2"
        >
          <LayoutDashboard size={18} />
          {dashboardLabel}
        </button>
      )}

      <button
        onClick={() => handleNavigation("/profile")}
        className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition-all duration-300 hover:translate-x-2 flex items-center gap-2"
      >
        <User size={18} />
        Profil
      </button>

      <button
        onClick={handleLogoutClick}
        className="w-full px-4 py-3 text-left text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-all duration-300 hover:translate-x-2 flex items-center gap-2"
      >
        <LogOut size={18} />
        Keluar
      </button>
    </div>
  );
};

export default MobileProfileMenu;
