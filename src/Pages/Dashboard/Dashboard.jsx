import React, { useEffect } from "react";
import { useNavigate } from "react-router";
import DashboardLayout from "../../Components/Layouts/DashboardLayout";
import { User, Car, MapPin, BarChart } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  // Redirect Admin ke user management
  useEffect(() => {
    navigate("/dashboard/users", { replace: true });
  }, [navigate]);

  const stats = [
    {
      icon: <User className="w-8 h-8" />,
      title: "Total Pengguna",
      value: "1,234",
      color: "bg-blue-500",
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Driver Aktif",
      value: "567",
      color: "bg-yellow-500",
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Perjalanan",
      value: "2,890",
      color: "bg-green-500",
    },
    {
      icon: <BarChart className="w-8 h-8" />,
      title: "Pendapatan",
      value: "Rp 12.5M",
      color: "bg-purple-500",
    },
  ];

  return (
    <DashboardLayout>
      <div className="h-full flex flex-col p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 flex-shrink-0 pl-12 lg:pl-0">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
              Dashboard
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Selamat datang di Sudut Bandung
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-900">Superwok</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
              user
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8 flex-shrink-0">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-4 sm:p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
            >
              <div
                className={`${stat.color} w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center text-white mb-3 sm:mb-4`}
              >
                {React.cloneElement(stat.icon, {
                  className: "w-6 h-6 sm:w-8 sm:h-8",
                })}
              </div>
              <h3 className="text-gray-600 text-xs sm:text-sm font-medium mb-1">
                {stat.title}
              </h3>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 shadow-md border border-gray-200">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <button
              onClick={() => navigate("/dashboard/users")}
              className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
            >
              <User className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mb-2" />
              <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                User Management
              </h4>
              <p className="text-xs sm:text-sm text-gray-600">
                Kelola pengguna sistem
              </p>
            </button>
            <button
              onClick={() => navigate("/dashboardPengelola")}
              className="p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left"
            >
              <Car className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 mb-2" />
              <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                Tour Packages
              </h4>
              <p className="text-xs sm:text-sm text-gray-600">
                Kelola paket wisata
              </p>
            </button>
            <button
              onClick={() => navigate("/dashboard/destinations")}
              className="p-4 border-2 border-gray-200 rounded-xl hover:border-pink-500 hover:bg-pink-50 transition-all text-left"
            >
              <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-pink-600 mb-2" />
              <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                Destinations
              </h4>
              <p className="text-xs sm:text-sm text-gray-600">
                Kelola destinasi wisata
              </p>
            </button>
            <button
              onClick={() => navigate("/dashboard/profile")}
              className="p-4 border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all text-left"
            >
              <BarChart className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 mb-2" />
              <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                Profile
              </h4>
              <p className="text-xs sm:text-sm text-gray-600">
                Lihat profil Anda
              </p>
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
