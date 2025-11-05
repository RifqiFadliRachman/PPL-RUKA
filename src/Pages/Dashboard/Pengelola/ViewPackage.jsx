import React, { useEffect, useMemo } from "react";
import { Package, Map, LogOut } from "lucide-react";
import DashboardLayout from "../../../Components/Layouts/DashboardLayout";
import ProfileDropdown from "../../../Components/Fragments/Common/ProfileDropdown";
import { useAuth } from "../../../Hooks/Auth/useAuth";
import { useNavigate, useParams } from "react-router";
import { useDetailTourPackage } from "../../../Hooks/TourPackage/useDetailTourPackage";
import { PageLoader } from "../../../Components/Elements/Common/Loading";
import { errorHandler } from "../../../Utils/errorHandler";

const formatRupiah = (number) => {
  const num = Number(number);
  if (isNaN(num)) return "Rp 0";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(num);
};

const getCardStyle = (index, totalCards) => {
  const baseStyles = {
    position: "absolute",
    width: "75%",
    height: "95%",
    top: "2.5%",
    transition: "transform 0.4s ease-out",
  };

  if (totalCards === 1) {
    return {
      ...baseStyles,
      left: "12.5%",
      zIndex: 10,
    };
  }

  if (totalCards === 2) {
    const styles = [
      { zIndex: 10, transform: "translateX(-15%) rotate(-8deg)" },
      { zIndex: 20, transform: "translateX(15%) rotate(8deg)" },
    ];
    return { ...baseStyles, left: "12.5%", ...styles[index] };
  }

  const styles = [
    { zIndex: 10, transform: "translateX(-25%) rotate(-12deg)" },
    { zIndex: 20, transform: "translateY(-5%) rotate(1deg)" },
    { zIndex: 30, transform: "translateX(25%) rotate(12deg)" },
  ];
  return { ...baseStyles, left: "12.5%", ...styles[index] };
};

const ViewPackage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const { tourPackage, loading, fetchTourPackageDetail } =
    useDetailTourPackage();

  useEffect(() => {
    const loadPackage = async () => {
      if (!id) return;
      const result = await fetchTourPackageDetail(id);
      if (!result.success) {
        errorHandler(new Error(result.error));
        navigate("/DashboardPengelola");
      }
    };
    loadPackage();
  }, [id, navigate, fetchTourPackageDetail]);

  const packageDescription = useMemo(() => {
    if (
      !tourPackage ||
      !tourPackage.destinations ||
      tourPackage.destinations.length === 0
    ) {
      return tourPackage?.description || "Tidak ada deskripsi.";
    }

    return tourPackage.destinations
      .map((dest) => dest.description)
      .filter(Boolean)
      .join("\n\n---\n\n");
  }, [tourPackage]);

  const getStatusDisplay = (status) => {
    if (status) {
      return { label: "Published", color: "#22c55e", dotColor: "#22c55e" };
    }
    return { label: "Draft", color: "#f97316", dotColor: "#f97316" };
  };

  const handleLogout = () => {
    window.location.href = "/logout";
  };

  if (loading) {
    return <PageLoader message="Memuat detail paket wisata..." />;
  }

  if (!tourPackage) {
    return (
      <DashboardLayout
        menuItems={[
          { path: "/DashboardPengelola", label: "Paket Wisata", icon: Package },
          {
            path: "/DashboardPengelola/destinations",
            label: "Destinasi",
            icon: Map,
          },
          { label: "Log Out", icon: LogOut, onClick: handleLogout },
        ]}
      >
        <div className="p-8">Data paket tidak ditemukan.</div>
      </DashboardLayout>
    );
  }

  const statusDisplay = getStatusDisplay(tourPackage.draft_published);
  const destinationsToShow = tourPackage.destinations
    ? tourPackage.destinations.slice(0, 3)
    : [];

  return (
    <DashboardLayout
      menuItems={[
        { path: "/DashboardPengelola", label: "Paket Wisata", icon: Package },
        {
          path: "/DashboardPengelola/destinations",
          label: "Destinasi",
          icon: Map,
        },
        { label: "Log Out", icon: LogOut, onClick: handleLogout },
      ]}
      onLogout={handleLogout}
    >
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-4 sm:mb-6 flex items-center justify-between gap-2">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 pl-12 lg:pl-0">
            Detail Paket Wisata
          </h1>
          {user && (
            <ProfileDropdown
              user={user}
              showDashboard={true}
              onLogout={() => (window.location.href = "/logout")}
            />
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-6xl">
          <div className="lg:col-span-1">
            <div className="rounded-xl border border-gray-200 p-3">
              <div className="relative h-[220px] rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden mb-3">
                {destinationsToShow.length > 0 ? (
                  destinationsToShow.map((dest, index) => (
                    <div
                      key={dest.id || index}
                      className="rounded-lg border-2 border-white shadow-lg overflow-hidden bg-gray-100"
                      style={getCardStyle(index, destinationsToShow.length)}
                    >
                      {dest.image_url ? (
                        <img
                          src={dest.image_url}
                          alt={dest.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center w-full h-full">
                          <Map size={32} className="text-gray-400" />
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-400">
                    <Package size={32} className="mx-auto" />
                    <span>Tidak ada gambar</span>
                  </div>
                )}
              </div>

              <div className="mt-4">
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  Status
                </label>
                <div
                  className="flex items-center gap-2 px-3 py-2 text-xs rounded-full bg-gray-50 border border-gray-300"
                  style={{ width: "fit-content" }}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full"
                    style={{ backgroundColor: statusDisplay.dotColor }}
                  />
                  <span style={{ color: statusDisplay.color }}>
                    {statusDisplay.label}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-xl border border-gray-200 p-4">
              <div className="text-sm font-semibold text-gray-800 mb-3">
                Destinasi
              </div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Nama
              </label>
              <input
                name="name"
                value={tourPackage.name}
                disabled
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-50 text-gray-700 cursor-not-allowed"
              />
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Alamat Destinasi
              </label>
              {(tourPackage.destinations || []).map((dest, index) => (
                <input
                  key={index}
                  name={`address-${index}`}
                  value={dest.address}
                  disabled
                  className="mb-2 w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-50 text-gray-700 cursor-not-allowed"
                />
              ))}
              {(tourPackage.destinations?.length || 0) < 3 &&
                Array.from({
                  length: 3 - (tourPackage.destinations?.length || 0),
                }).map((_, i) => (
                  <input
                    key={`placeholder-${i}`}
                    value=""
                    disabled
                    className="mb-2 w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-50 text-gray-700 cursor-not-allowed"
                  />
                ))}
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Harga
              </label>
              <input
                name="price"
                value={formatRupiah(tourPackage.total_price)}
                disabled
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-50 text-gray-700 cursor-not-allowed"
              />
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Durasi
              </label>
              <input
                name="duration"
                value={`${tourPackage.total_tour_duration || 0} menit`}
                disabled
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-50 text-gray-700 cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        <div className="max-w-6xl mt-5">
          <div className="text-sm font-semibold text-gray-800 mb-2">
            Deskripsi
          </div>
          <div className="rounded-xl border border-gray-200 overflow-hidden">
            <textarea
              value={packageDescription}
              disabled
              rows={10}
              className="w-full p-4 outline-none resize-y min-h-[120px] bg-gray-50 text-gray-700 cursor-not-allowed whitespace-pre-wrap"
            />
          </div>

          <div className="mt-5">
            <div className="text-sm font-semibold text-gray-800 mb-2">
              Fasilitas
            </div>
            <div className="rounded-xl border border-gray-200 p-4 bg-gray-50">
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                {(tourPackage.facility || ["Tidak ada fasilitas"]).map(
                  (facility, idx) => (
                    <li key={idx}>{facility}</li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 mt-5">
            <button
              onClick={() => navigate("/DashboardPengelola")}
              className="px-4 py-2 rounded-lg bg-[#556fb5] text-white hover:bg-[#4659a0]"
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ViewPackage;
