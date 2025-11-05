import React, { useState, useEffect } from "react";
import {
  Package,
  Map,
  LogOut,
  Eye,
  SquarePen,
  Trash2,
  Plus,
} from "lucide-react";
import DashboardLayout from "../../../Components/Layouts/DashboardLayout";
import ProfileDropdown from "../../../Components/Fragments/Common/ProfileDropdown";
import ModalConfirmation from "../../../Components/Fragments/Modal/ModalConfirmation";
import ModalDeleteDestination from "../../../Components/Fragments/Modal/ModalDeleteDestination";
import ModalResponse from "../../../Components/Fragments/Modal/ModalResponse";
import { PageLoader } from "../../../Components/Elements/Common/Loading";
import { useAuth } from "../../../Hooks/Auth/useAuth";
import { useNavigate } from "react-router";
import SearchFilterBar from "../../../Components/Fragments/Dashboard/SearchFilterBar";
import { useDestination } from "../../../Hooks/Destination/useDestination";
import { useDeleteDestination } from "../../../Hooks/Destination/useDeleteDestination";

const formatRupiah = (number) => {
  const num = Number(number);
  if (isNaN(num)) return "Rp 0,00";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};

// PERUBAHAN DISINI: Definisikan opsi sortir yang benar untuk Destinasi
const destinationSortOptions = [
  { value: "", label: "Urutkan Sesuai" },
  { value: "ticket_price_asc", label: "Harga Termurah" },
  { value: "ticket_price_desc", label: "Harga Termahal" },
  { value: "estimated_duration_asc", label: "Durasi Tercepat" },
  { value: "estimated_duration_desc", label: "Durasi Terlama" },
];

const TableRow = ({ index, destination, onView, onEdit, onDelete }) => (
  <tr className="border-b border-gray-200 last:border-0 hover:bg-gray-50 transition-colors">
    <td className="py-3 px-4 text-sm text-gray-500 w-10">{index}.</td>
    <td className="py-3 px-4">
      {destination.image_url ? (
        <img
          src={destination.image_url}
          alt={destination.name}
          className="w-9 h-9 rounded-md object-cover bg-gray-200"
        />
      ) : (
        <div className="w-9 h-9 rounded-md bg-gray-200 flex items-center justify-center">
          <Map size={16} className="text-gray-400" />
        </div>
      )}
    </td>
    <td className="py-3 px-4">
      <div className="text-gray-900 text-sm font-medium">
        {destination.name}
      </div>
    </td>
    <td className="py-3 pl-5 px-4 text-sm text-gray-600">
      {destination.address}
    </td>
    <td className="py-3 pl-5 px-4 text-sm text-gray-600 max-w-xs truncate">
      {destination.description}
    </td>
    <td className="py-3 pl-5 px-4 font-semibold text-gray-900">
      {formatRupiah(destination.ticket_price)}
    </td>
    <td className="py-3 pl-5 px-4">
      <div className="flex items-center gap-2">
        <button
          onClick={onView}
          className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded"
          title="Lihat Detail"
        >
          <Eye size={16} strokeWidth={1.5} />
        </button>
        <button
          onClick={onEdit}
          className="p-1.5 text-pink-500 hover:text-pink-600 hover:bg-pink-50 rounded"
          title="Edit"
        >
          <SquarePen size={16} strokeWidth={1.5} />
        </button>
        <button
          onClick={onDelete}
          className="p-1.5 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded"
          title="Hapus"
        >
          <Trash2 size={16} strokeWidth={1.5} />
        </button>
      </div>
    </td>
  </tr>
);

const DestinationsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { destinations, meta, loading, fetchDestinations } = useDestination();
  const { removeDestination } = useDeleteDestination();
  const [searchValue, setSearchValue] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [isNavigating, setIsNavigating] = useState(false);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [responseType, setResponseType] = useState("success");
  const [responseMessage, setResponseMessage] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      const params = { page: currentPage, limit: perPage, search: searchValue };
      if (sortBy) {
        const parts = sortBy.split("_");
        const order = parts.pop();
        const sortField = parts.join("_");
        params.sort = sortField;
        params.order = order;
      }
      fetchDestinations(params);
    }, 500);
    return () => clearTimeout(handler);
  }, [currentPage, perPage, searchValue, sortBy, fetchDestinations]);

  const handleView = (id) => {
    setIsNavigating(true);
    navigate(`/DashboardPengelola/destinations/view/${id}`);
  };
  const handleEdit = (id) => {
    setIsNavigating(true);
    navigate(`/DashboardPengelola/destinations/edit/${id}`);
  };
  const handleDeleteClick = (id) => {
    setSelectedDeleteId(id);
    setShowDeleteModal(true);
  };
  const handleDeleteConfirm = async () => {
    if (!selectedDeleteId) return;
    setShowDeleteModal(false);
    try {
      const result = await removeDestination(selectedDeleteId);
      if (result.success) {
        setSelectedDeleteId(null);
        setResponseType("success");
        setResponseMessage(result.message || "Destinasi berhasil dihapus");
        setShowResponseModal(true);
        fetchDestinations({ page: 1, limit: perPage, search: searchValue });
        setCurrentPage(1);
      } else {
        setResponseType("error");
        setResponseMessage(result.error || "Gagal menghapus destinasi");
        setShowResponseModal(true);
      }
    } catch (error) {
      setResponseType("error");
      setResponseMessage(
        error.message || "Terjadi kesalahan saat menghapus destinasi"
      );
      setShowResponseModal(true);
    }
  };

  const handleLogout = () => setShowLogoutModal(true);
  const handleCreate = () => {
    setIsNavigating(true);
    navigate("/DashboardPengelola/destinations/create");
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
  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const perPageOptions = [5, 10, 20, 50];
  const {
    total_items = 0,
    per_page = 10,
    current_page = 1,
    last_page = 1,
  } = meta || {};
  const displayStart =
    total_items === 0 ? 0 : (current_page - 1) * per_page + 1;
  const displayEnd = Math.min(current_page * per_page, total_items);

  if (isNavigating) return <PageLoader message="Memuat halaman..." />;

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
                Dashboard Destinasi
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Kelola destinasi, status dan detail wisata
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
                onClick={handleCreate}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#556FB5] shadow font-semibold"
              >
                <Plus size={18} />
                Create
              </button>
            </div>
          </div>

          <div className="mb-4">
            <SearchFilterBar
              value={searchValue}
              onChange={handleSearchChange}
              sortValue={sortBy}
              onSortChange={handleSortChange}
              placeholder="Cari destinasi wisata..."
              sortOptions={destinationSortOptions} // PERUBAHAN DISINI: Kirim opsi yang benar sebagai prop
              onFilterChange={null} // Nonaktifkan filter status untuk halaman ini
            />
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden flex flex-col">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      No
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Gambar
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Nama
                    </th>
                    <th className="text-left py-3 pl-5 px-4 font-semibold text-gray-700">
                      Alamat
                    </th>
                    <th className="text-left py-3 pl-5 px-4 font-semibold text-gray-700">
                      Deskripsi
                    </th>
                    <th className="text-left py-3 pl-5 px-4 font-semibold text-gray-700">
                      Harga
                    </th>
                    <th className="text-left py-3 pl-5 px-4 font-semibold text-gray-700">
                      Atur
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan="7"
                        className="py-6 text-center text-gray-500"
                      >
                        Memuat data...
                      </td>
                    </tr>
                  ) : destinations.length > 0 ? (
                    destinations.map((dest, idx) => (
                      <TableRow
                        key={dest.id}
                        index={(current_page - 1) * per_page + idx + 1}
                        destination={dest}
                        onView={() => handleView(dest.id)}
                        onEdit={() => handleEdit(dest.id)}
                        onDelete={() => handleDeleteClick(dest.id)}
                      />
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="7"
                        className="py-6 text-center text-gray-500"
                      >
                        Tidak ada data yang cocok.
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
                  : `Menampilkan ${displayStart}-${displayEnd} dari ${total_items} destinasi`}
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
      <ModalDeleteDestination
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedDeleteId(null);
        }}
        onConfirm={handleDeleteConfirm}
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

export default DestinationsPage;
