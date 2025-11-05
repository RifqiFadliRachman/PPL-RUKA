import React, { useState, useEffect, useCallback } from "react";
import { ChevronDown, Package, Map, LogOut, Sparkles } from "lucide-react";
import DashboardLayout from "../../../Components/Layouts/DashboardLayout";
import ProfileDropdown from "../../../Components/Fragments/Common/ProfileDropdown";
import ModalConfirmation from "../../../Components/Fragments/Modal/ModalConfirmation";
import LoadingGenerate from "../../../Components/Elements/Common/LoadingGenerate";
import ModalResponse from "../../../Components/Fragments/Modal/ModalResponse";
import { useAuth } from "../../../Hooks/Auth/useAuth";
import { useNavigate } from "react-router";
import SearchFilterBar from "../../../Components/Fragments/Dashboard/SearchFilterBar";
import { useTourPackages } from "../../../Hooks/TourPackage/useTourPackages";
import { useManageTourPackage } from "../../../Hooks/TourPackage/useManageTourPackage";

const formatRupiah = (number) => {
  const num = Number(number);
  if (isNaN(num)) return "Rp 0";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(num);
};

const StatusDropdown = ({ currentStatus, onStatusChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const statusOptions = [
    { value: "draft", label: "Draft", color: "#f97316", dotColor: "#f97316" },
    {
      value: "published",
      label: "Published",
      color: "#22c55e",
      dotColor: "#22c55e",
    },
  ];
  const currentOption = statusOptions.find(
    (opt) => opt.value === currentStatus
  );
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1 text-xs rounded-full bg-white border border-gray-200 text-[#556FB5] hover:bg-gray-50 transition-colors"
      >
        {currentOption ? (
          <>
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: currentOption.dotColor }}
            />
            {currentOption.label}
          </>
        ) : (
          "Select Status"
        )}
        <ChevronDown size={12} />
      </button>
      {isOpen && (
        <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[120px]">
          {statusOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onStatusChange(option.value);
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
              style={{ color: option.color }}
            >
              <span
                className="inline-block w-2 h-2 rounded-full"
                style={{ backgroundColor: option.dotColor }}
              />
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const TableRow = ({ index, pkg, onStatusChange, onDetail }) => (
  <tr className="border-b border-gray-200 last:border-0 hover:bg-gray-50 transition-colors">
    <td className="px-4 py-4 text-sm text-gray-500 text-center">{index}.</td>
    <td className="px-4 py-4">
      <div className="flex items-center justify-center -space-x-4">
        {(pkg.destinations || []).slice(0, 3).map((dest, i) => (
          <div
            key={dest.id || i}
            className="w-9 h-9 rounded-full border-2 border-white shadow bg-gray-200 flex-shrink-0 flex items-center justify-center"
          >
            {dest.image_url ? (
              <img
                src={dest.image_url}
                alt={dest.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <Map size={14} className="text-gray-400" />
            )}
          </div>
        ))}
      </div>
    </td>
    <td className="px-4 py-4">
      <div className="text-gray-900 text-sm font-medium">{pkg.name}</div>
    </td>
    <td className="px-4 py-4 text-sm text-gray-600">
      {pkg.destinations && pkg.destinations.length > 0
        ? pkg.destinations[0].address
        : "N/A"}
    </td>
    <td className="px-4 py-4 text-sm text-gray-600 max-w-xs truncate">
      {pkg.destinations && pkg.destinations.length > 0
        ? pkg.destinations.map((d) => d.name).join(", ")
        : "Tidak ada deskripsi"}
    </td>
    <td className="px-4 py-4 font-semibold text-gray-900 whitespace-nowrap text-center">
      {formatRupiah(pkg.total_price)}
    </td>
    <td className="px-4 py-4 whitespace-nowrap text-center">
      <StatusDropdown
        currentStatus={pkg.draft_published ? "published" : "draft"}
        onStatusChange={() => onStatusChange(pkg.id)}
      />
    </td>
    <td className="px-4 py-4 whitespace-nowrap text-center">
      <button
        onClick={onDetail}
        className="text-sm text-[#556FB5] hover:underline"
      >
        Detail
      </button>
    </td>
  </tr>
);

const DashboardPengelola = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { packages, meta, loading, fetchTourPackages } = useTourPackages();
  const {
    generatePackages,
    toggleStatus,
    loading: manageLoading,
  } = useManageTourPackage();
  const [searchValue, setSearchValue] = useState("");
  const [filterStatus, setFilterStatus] = useState("semua");
  const [sortBy, setSortBy] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [responseType, setResponseType] = useState("success");

  const loadData = useCallback(() => {
    const params = {
      page: currentPage,
      limit: perPage,
    };
    if (searchValue.trim()) {
      params.q = searchValue.trim();
    }
    if (filterStatus !== "semua") {
      params.status = filterStatus;
    }
    if (sortBy) {
      params.sort_by = sortBy;
    }
    fetchTourPackages(params);
  }, [
    currentPage,
    perPage,
    searchValue,
    filterStatus,
    sortBy,
    fetchTourPackages,
  ]);

  useEffect(() => {
    const handler = setTimeout(() => {
      loadData();
    }, 500);
    return () => clearTimeout(handler);
  }, [searchValue, currentPage, perPage, filterStatus, sortBy, loadData]);

  const handleStatusChange = async (packageId) => {
    const result = await toggleStatus(packageId);
    if (result.success) {
      loadData();
    } else {
      setResponseType("error");
      setResponseMessage(result.error || "Gagal mengubah status");
      setShowResponseModal(true);
    }
  };

  const handleDetail = (id) =>
    navigate(`/DashboardPengelola/package/view/${id}`);
  const handleLogout = () => setShowLogoutModal(true);
  const handleGenerate = async () => {
    const result = await generatePackages();
    if (result.success) {
      setResponseType("success");
      setResponseMessage(result.message || "Paket berhasil digenerate!");
      setShowResponseModal(true);
      setCurrentPage(1);
      loadData();
    } else {
      setResponseType("error");
      setResponseMessage(result.error || "Gagal generate paket");
      setShowResponseModal(true);
    }
  };

  const handlePageChange = (newPage) => setCurrentPage(newPage);
  const handlePerPageChange = (newPerPage) => {
    setPerPage(newPerPage);
    setCurrentPage(1);
  };
  const handleSearchChange = (value) => {
    setSearchValue(value);
    setCurrentPage(1);
  };
  const handleFilterChange = (value) => {
    setFilterStatus(value);
    setCurrentPage(1);
  };
  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const {
    total_items = 0,
    per_page = 10,
    current_page = 1,
    last_page = 1,
  } = meta || {};
  const displayStart =
    total_items === 0 ? 0 : (current_page - 1) * per_page + 1;
  const displayEnd = Math.min(current_page * per_page, total_items);
  const perPageOptions = [5, 10, 20, 50];

  return (
    <>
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
            <div className="pl-12 lg:pl-0">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900">
                Dashboard Paket Wisata
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Kelola paket, status dan detail wisata
              </p>
            </div>
            {user && (
              <div className="border border-gray-300 rounded-full">
                <ProfileDropdown
                  user={user}
                  showDashboard={true}
                  onLogout={handleLogout}
                />
              </div>
            )}
          </div>

          <div className="mb-6 p-6 rounded-2xl bg-[#556FB5] text-white shadow flex items-center justify-between">
            <div>
              <div className="text-lg font-semibold">
                Halo, {user?.fullname || "Pengguna"} 👋
              </div>
              <div className="text-sm opacity-90">
                Selamat datang, dashboard Anda siap!
              </div>
            </div>
            <div className="flex justify-end mr-4">
              <button
                onClick={handleGenerate}
                disabled={manageLoading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white shadow transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0 active:scale-95 disabled:bg-pink-300 disabled:cursor-not-allowed"
                style={{ backgroundColor: "#e4508f" }}
              >
                <Sparkles size={18} />
                Generate
              </button>
            </div>
          </div>

          <div className="mb-4">
            <SearchFilterBar
              value={searchValue}
              onChange={handleSearchChange}
              filterValue={filterStatus}
              onFilterChange={handleFilterChange}
              sortValue={sortBy}
              onSortChange={handleSortChange}
              placeholder="Cari Paket Wisata..."
            />
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 h-full flex flex-col overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-center text-xs lg:text-sm font-semibold text-gray-700 w-16">
                      Nomor
                    </th>
                    <th className="px-4 py-3 text-center text-xs lg:text-sm font-semibold text-gray-700 w-28">
                      Gambar
                    </th>
                    <th className="px-4 py-3 text-left text-xs lg:text-sm font-semibold text-gray-700 w-1/4">
                      Nama Paket Wisata
                    </th>
                    <th className="px-4 py-3 text-left text-xs lg:text-sm font-semibold text-gray-700 w-1/5">
                      Lokasi
                    </th>
                    <th className="px-4 py-3 text-left text-xs lg:text-sm font-semibold text-gray-700 w-1/5">
                      Deskripsi
                    </th>
                    <th className="px-4 py-3 text-center text-xs lg:text-sm font-semibold text-gray-700 w-32">
                      Harga
                    </th>
                    <th className="px-4 py-3 text-center text-xs lg:text-sm font-semibold text-gray-700 w-32">
                      Status
                    </th>
                    <th className="px-4 py-3 text-center text-xs lg:text-sm font-semibold text-gray-700 w-24">
                      Detail
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading && packages.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center py-10">
                        Memuat data...
                      </td>
                    </tr>
                  ) : packages.length > 0 ? (
                    packages.map((pkg, idx) => (
                      <TableRow
                        key={pkg.id}
                        index={
                          (meta.current_page - 1) * meta.per_page + idx + 1
                        }
                        pkg={pkg}
                        onStatusChange={() => handleStatusChange(pkg.id)}
                        onDetail={() => handleDetail(pkg.id)}
                      />
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="8"
                        className="text-center py-10 text-gray-500"
                      >
                        Tidak ada data paket wisata ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="px-4 py-4 border-t border-gray-200 bg-gray-50 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="text-sm text-gray-600">
                {total_items === 0
                  ? "Tidak ada data"
                  : `Menampilkan ${displayStart}-${displayEnd} dari ${total_items} paket`}
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Per halaman</span>
                  <select
                    value={per_page}
                    onChange={(e) =>
                      handlePerPageChange(Number(e.target.value))
                    }
                    className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm"
                  >
                    {perPageOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePageChange(current_page - 1)}
                    disabled={current_page <= 1}
                    className="px-3 py-1.5 rounded-lg border text-sm font-medium disabled:bg-gray-100 disabled:text-gray-400 border-gray-300 text-gray-700 hover:bg-gray-100"
                  >
                    Sebelumnya
                  </button>
                  <span className="text-sm text-gray-600">
                    Hal {current_page} dari {last_page}
                  </span>
                  <button
                    type="button"
                    onClick={() => handlePageChange(current_page + 1)}
                    disabled={current_page >= last_page}
                    className="px-3 py-1.5 rounded-lg border text-sm font-medium disabled:bg-gray-100 disabled:text-gray-400 border-gray-300 text-gray-700 hover:bg-gray-100"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>

      <ModalConfirmation
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={() => {
          window.location.href = "/logout";
        }}
        type="logout"
      />
      <LoadingGenerate
        isOpen={manageLoading}
        message="Sedang Proses Generate..."
      />
      <ModalResponse
        isOpen={showResponseModal}
        onClose={() => setShowResponseModal(false)}
        type={responseType}
        message={responseMessage}
      />
    </>
  );
};

export default DashboardPengelola;
