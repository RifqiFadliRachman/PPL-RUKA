import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { Menu, X } from "lucide-react";
import Button from "../../Elements/Buttons/Button";
import { useAuth } from "../../../Hooks/Auth/useAuth";
import ModalConfirmation from "../Modal/ModalConfirmation";
import ProfileDropdown from "./ProfileDropdown";
import MobileProfileMenu from "./MobileProfileMenu";

const Navbar = ({ onOpenRegisterModal }) => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      if (location.pathname !== "/") {
        setActiveSection("");
        return;
      }

      const sections = ["beranda", "destinasi", "tour", "tentang", "kontak"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const scrollToSection = (sectionId) => {
    if (location.pathname !== "/") {
      if (sectionId === "tour") {
        navigate("/tour");
      } else if (sectionId === "destinasi") {
        navigate("/destination");
      } else {
        navigate(`/#${sectionId}`);
      }
      setIsMobileMenuOpen(false);
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 64;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const menuItems = [
    { name: "Beranda", id: "beranda" },
    { name: "Destinasi", id: "destinasi" },
    { name: "Tour", id: "tour" },
    { name: "Tentang", id: "tentang" },
    { name: "Kontak", id: "kontak" },
  ];

  const getDashboardConfig = () => {
    if (!user?.role?.name)
      return { show: false, path: "/", label: "Dashboard" };

    switch (user.role.name) {
      case "Admin":
        return {
          show: true,
          path: "/dashboard/users",
          label: "Dashboard Admin",
        };
      case "Pengelola Wisata":
        return {
          show: true,
          path: "/DashboardPengelola/destinations",
          label: "Dashboard Destinasi",
        };
      default:
        return { show: false, path: "/", label: "Dashboard" };
    }
  };

  const dashboardConfig = getDashboardConfig();

  const isMenuItemActive = (itemId) => {
    if (location.pathname.startsWith("/tour") && itemId === "tour") {
      return true;
    }
    if (
      location.pathname.startsWith("/destination") &&
      itemId === "destinasi"
    ) {
      return true;
    }
    if (location.pathname === "/" && activeSection === itemId) {
      return true;
    }
    return false;
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
          scrolled ? "shadow-lg" : "shadow-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div
              onClick={() => navigate("/")}
              className="flex items-center gap-2 transform transition-transform hover:scale-105 cursor-pointer"
              role="button"
              aria-label="Kembali ke beranda"
            >
              <img
                src="/images/LOGO.svg"
                alt="Sudut Bandung"
                className="h-10 w-auto"
              />
            </div>
            <ul className="max-[920px]:hidden flex items-center gap-12">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`relative text-sm font-medium transition-all duration-300 py-1 group ${
                      isMenuItemActive(item.id)
                        ? "text-primary"
                        : "text-gray-700 hover:text-primary"
                    }`}
                  >
                    <span className="relative z-10">{item.name}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-primary transition-all duration-500 ease-out ${
                        isMenuItemActive(item.id)
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>

            <div className="items-center gap-4 max-[920px]:hidden flex">
              {!isAuthenticated ? (
                <>
                  <Button
                    variant="ghost"
                    size="md"
                    onClick={() => navigate("/login")}
                  >
                    Masuk
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => navigate("/register")}
                  >
                    Daftar
                  </Button>
                  <Button
                    variant="pink"
                    size="md"
                    onClick={onOpenRegisterModal}
                  >
                    Gabung Mitra
                  </Button>
                </>
              ) : (
                <ProfileDropdown
                  user={user}
                  showDashboard={dashboardConfig.show}
                  dashboardPath={dashboardConfig.path}
                  dashboardLabel={dashboardConfig.label}
                  onLogout={handleLogout}
                />
              )}
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="max-[920px]:block hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-all duration-300 transform hover:scale-110"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="max-[920px]:block hidden py-4 border-t border-gray-200 animate-slideDown">
              <ul className="space-y-1 mb-4">
                {menuItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 transform hover:translate-x-2 ${
                        isMenuItemActive(item.id)
                          ? "bg-primary/10 text-primary"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>

              {!isAuthenticated ? (
                <div className="space-y-2 pt-4 border-t border-gray-200">
                  <Button
                    variant="ghost"
                    size="md"
                    fullWidth
                    onClick={() => {
                      navigate("/login");
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    Masuk
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    fullWidth
                    onClick={() => {
                      navigate("/register");
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    Daftar
                  </Button>
                  <Button
                    variant="pink"
                    size="md"
                    fullWidth
                    onClick={onOpenRegisterModal}
                  >
                    Gabung Mitra
                  </Button>
                </div>
              ) : (
                <MobileProfileMenu
                  user={user}
                  showDashboard={dashboardConfig.show}
                  dashboardPath={dashboardConfig.path}
                  dashboardLabel={dashboardConfig.label}
                  onLogout={handleLogout}
                  onNavigate={() => setIsMobileMenuOpen(false)}
                />
              )}
            </div>
          )}
        </div>
      </nav>

      <ModalConfirmation
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={() => {
          window.location.href = "/logout";
        }}
        type="logout"
      />
    </>
  );
};

export default Navbar;
