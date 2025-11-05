import React, { useEffect } from "react";
import { Package, Map, LogOut, ArrowLeft } from "lucide-react";
import DashboardLayout from "../../../Components/Layouts/DashboardLayout";
import ProfileDropdown from "../../../Components/Fragments/Common/ProfileDropdown";
import { PageLoader } from "../../../Components/Elements/Common/Loading";
import { useAuth } from "../../../Hooks/Auth/useAuth";
import { useDetailDestination } from "../../../Hooks/Destination/useDetailDestination";
import { useNavigate, useParams } from "react-router";
import { errorHandler } from "../../../Utils/errorHandler";

const formatRupiah = (number) => {
  const num = Number(number);
  if (isNaN(num)) {
    return "Rp 0,00";
  }
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};

const ViewDestination = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const { destination, loading, fetchDestinationDetail } =
    useDetailDestination();

  useEffect(() => {
    const loadDestination = async () => {
      if (!id) return;
      const result = await fetchDestinationDetail(id);
      if (!result.success) {
        errorHandler(new Error(result.error));
        navigate("/DashboardPengelola/destinations");
      }
    };
    loadDestination();
  }, [id, navigate, fetchDestinationDetail]);

  const handleLogout = () => {
    window.location.href = "/logout";
  };

  const daysOfWeek = [
    "minggu",
    "senin",
    "selasa",
    "rabu",
    "kamis",
    "jumat",
    "sabtu",
  ];
  const openDays = destination?.open_days?.map((d) => d.toLowerCase()) || [];

  const handleBack = () => {
    navigate("/DashboardPengelola/destinations");
  };

  if (loading) {
    return <PageLoader message="Memuat detail destinasi..." />;
  }

  if (!destination) {
    return <div className="p-8">Data destinasi tidak ditemukan.</div>;
  }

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
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Kembali"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900">
              Detail Destinasi
            </h1>
          </div>
          {user && (
            <ProfileDropdown
              user={user}
              showDashboard={true}
              onLogout={handleLogout}
            />
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-6xl">
          <div className="lg:col-span-1">
            <div className="rounded-xl border border-gray-200 p-3">
              <div className="h-[220px] rounded-lg border border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden">
                {destination.image_url ? (
                  <img
                    src={destination.image_url}
                    alt={destination.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-gray-400 text-sm">
                    Tidak ada gambar
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-xl border border-gray-200 p-4">
              <div className="text-sm font-semibold text-gray-800 mb-3">
                Informasi Destinasi
              </div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Nama
              </label>
              <input
                value={destination.name}
                disabled
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-50 cursor-not-allowed"
              />
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Alamat
              </label>
              <input
                value={destination.address}
                disabled
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-50 cursor-not-allowed"
              />
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Waktu buka
                  </label>
                  <input
                    value={destination.opening_time || "-"}
                    disabled
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs bg-gray-50 cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Waktu tutup
                  </label>
                  <input
                    value={destination.closing_time || "-"}
                    disabled
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs bg-gray-50 cursor-not-allowed"
                  />
                </div>
              </div>
              <div className="mb-3">
                <div className="text-xs font-semibold text-gray-700 mb-2">
                  Hari Buka
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-gray-700">
                  {daysOfWeek.map((day) => (
                    <label
                      key={day}
                      className="inline-flex items-center gap-2 capitalize"
                    >
                      <input
                        type="checkbox"
                        checked={openDays.includes(day)}
                        disabled
                        className="cursor-not-allowed"
                      />
                      {day}
                    </label>
                  ))}
                </div>
              </div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Harga Tiket
              </label>
              <input
                value={formatRupiah(destination.ticket_price)}
                disabled
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-50 cursor-not-allowed"
              />
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Estimasi Durasi (Menit)
              </label>
              <input
                value={
                  destination.estimated_duration
                    ? `${destination.estimated_duration} menit`
                    : "-"
                }
                disabled
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-50 cursor-not-allowed"
              />
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Latitude
              </label>
              <input
                value={destination.latitude}
                disabled
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-50 cursor-not-allowed"
              />
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Longitude
              </label>
              <input
                value={destination.longitude}
                disabled
                className="w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-50 cursor-not-allowed"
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
              value={destination.description || "Tidak ada deskripsi."}
              disabled
              rows={10}
              className="w-full p-4 outline-none resize-y min-h-[220px] bg-gray-50 cursor-not-allowed"
            />
          </div>
          <div className="flex items-center justify-end gap-2 mt-3">
            <button
              onClick={handleBack}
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

export default ViewDestination;
