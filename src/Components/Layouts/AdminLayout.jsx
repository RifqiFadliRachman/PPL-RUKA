import React, { useState, useEffect, useRef } from "react";
import { Package, MapPin, LogOut, Bell, UserCircle2, SlidersHorizontal, Search, Home, ChevronDown } from "lucide-react";
import { Link, NavLink } from "react-router";
import Sidebar from "../Fragments/Common/Sidebar";

const SidebarLink = ({ to, icon: Icon, children }) => (
    <NavLink
        to={to}
        end={to === "/dashboard"}
        className={({ isActive }) => {
            const baseClasses = "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors";
            if (isActive) {
                return `${baseClasses} bg-[#556FB5] text-white`;
            }
            return `${baseClasses} bg-white text-gray-700 border border-gray-200 hover:bg-[#556FB5] hover:text-white hover:border-[#556FB5]`;
        }}
    >
        <Icon size={20} />
        <span className="text-sm font-medium">{children}</span>
    </NavLink>
);

const UserDropdown = () => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-3 px-3 py-2 rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
            >
                <div className="leading-tight text-left">
                    <div className="text-sm font-semibold text-gray-900">Dadang Padang</div>
                    <div className="text-xs text-gray-500">Pengelola Wisata</div>
                </div>
                <UserCircle2 size={22} className="text-[#556FB5]" />
                <ChevronDown size={16} className="text-gray-500" />
            </button>

            {isOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-[200px]">
                    <div className="p-3 border-b border-gray-100">
                        <div className="text-sm font-semibold text-gray-900">Dadang Padang</div>
                        <div className="text-xs text-gray-500">Pengelola Wisata</div>
                    </div>
                    <div className="py-1">
                        <Link
                            to="/dashboard"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            <Home size={16} className="text-[#556FB5]" />
                            <span>Beranda</span>
                        </Link>
                        <Link
                            to="/logout"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            <LogOut size={16} className="text-[#556FB5]" />
                            <span>Logout</span>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

const AdminLayout = ({ title = "Paket Wisata", children }) => {
    return (
        <div className="min-h-screen bg-white flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 p-0 flex flex-col shadow-lg" style={{ boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05)' }}>
                <Sidebar
                    userName="Sudut Bandung"
                    menuItems={[
                        { path: "/DashboardPengelola", label: "Paket Wisata", icon: Package },
                        { path: "/DashboardPengelola/destinations", label: "Destinasi", icon: MapPin },
                    ]}
                />
            </aside>

            {/* Main */}
            <main className="flex-1 p-6">
                {/* Topbar */}
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
                    <div className="flex items-center gap-3">
                        {/* Search */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Cari..."
                                className="pl-10 pr-4 py-2 rounded-full bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#AEDDCD]"
                            />
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        </div>
                        {/* Filter */}
                        <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-gray-200 cursor-pointer">
                            <SlidersHorizontal size={16} className="text-[#556FB5]" />
                            <span className="text-sm text-gray-700">Filter</span>
                        </div>
                        {/* Notification */}
                        <button className="p-2 rounded-full bg-white border border-gray-200">
                            <Bell size={18} className="text-[#556FB5]" />
                        </button>
                        {/* User */}
                        <UserDropdown />
                    </div>
                </div>

                {children}
            </main>
        </div>
    );
};

export default AdminLayout;


