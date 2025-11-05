import React, { useState } from "react";
import Sidebar from "../Fragments/Common/Sidebar";
import { Menu } from "lucide-react";

const DashboardLayout = ({ children, menuItems, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <style>{`
        .dashboard-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .dashboard-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .dashboard-scrollbar::-webkit-scrollbar-thumb {
          background: #000000;
          border-radius: 10px;
        }
        .dashboard-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #1f2937;
        }
      `}</style>
      {/* Mobile Menu Button - Only show hamburger when sidebar is closed */}
      {!isSidebarOpen && (
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="fixed top-4 left-4 z-50 rounded-lg bg-white p-2 shadow-lg lg:hidden"
          aria-label="Open Menu"
        >
          <Menu size={24} />
        </button>
      )}

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar 
          onNavigate={() => setIsSidebarOpen(false)} 
          onClose={() => setIsSidebarOpen(false)}
          menuItems={menuItems}
          onLogout={onLogout}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto dashboard-scrollbar">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
