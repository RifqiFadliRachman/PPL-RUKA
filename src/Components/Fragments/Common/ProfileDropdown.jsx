import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ChevronDown, LogOut, User, LayoutDashboard } from "lucide-react";

const ProfileDropdown = ({
  user,
  showDashboard = false,
  dashboardPath = "/",
  dashboardLabel = "Beranda",
  onLogout,
}) => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsDropdownOpen(false);
  };

  const handleLogoutClick = () => {
    setIsDropdownOpen(false);
    onLogout();
  };

  return (
    <div className="relative z-50" ref={dropdownRef}>
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center gap-3 px-4 py-2 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
      >
        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center transition-transform hover:rotate-12 overflow-hidden">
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
        <div className="text-left">
          <p className="text-sm font-medium text-gray-900 line-clamp-1">
            {user?.fullname}
          </p>
          <p className="text-xs text-gray-500">{user?.role?.name}</p>
        </div>
        <ChevronDown
          size={16}
          className={`text-gray-700 transition-transform duration-300 ${
            isDropdownOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isDropdownOpen && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-slideDown z-50">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="font-medium text-gray-900 text-sm line-clamp-1">
              {user?.fullname}
            </p>
            <p className="text-xs text-gray-500 line-clamp-1">{user?.email}</p>
          </div>

          {showDashboard && (
            <button
              onClick={() => handleNavigation(dashboardPath)}
              className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <LayoutDashboard size={16} />
              {dashboardLabel}
            </button>
          )}

          <button
            onClick={() => handleNavigation("/profile")}
            className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <User size={16} />
            Profil
          </button>

          <hr className="my-2" />

          <button
            onClick={handleLogoutClick}
            className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
          >
            <LogOut size={16} />
            Keluar
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
