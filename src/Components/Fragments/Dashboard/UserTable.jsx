import React from "react";
import UserTableRow from "./UserTableRow";

const UserTable = ({
  users = [],
  onViewDetail,
  loading = false,
  currentPage = 1,
  totalPages = 1,
  perPage = 10,
  totalItems = 0,
  onPageChange,
  onPerPageChange,
}) => {
  const safeCurrentPage = Math.max(1, currentPage);
  const safePerPage = perPage || 10;
  const safeTotalPages = Math.max(1, totalPages || 1);
  const effectiveTotalItems = totalItems || users.length;
  const startItem =
    effectiveTotalItems === 0
      ? 0
      : (safeCurrentPage - 1) * safePerPage + 1;
  const endItem =
    effectiveTotalItems === 0
      ? 0
      : Math.min(startItem + users.length - 1, effectiveTotalItems);
  const displayStart = endItem === 0 ? 0 : Math.min(startItem, endItem);
  const displayEnd = endItem;

  const defaultPerPageOptions = [5, 10, 20, 50];
  const perPageOptions = defaultPerPageOptions.includes(safePerPage)
    ? defaultPerPageOptions
    : [...defaultPerPageOptions, safePerPage].sort((a, b) => a - b);

  const handlePrevPage = () => {
    if (loading || safeCurrentPage <= 1) return;
    onPageChange?.(safeCurrentPage - 1);
  };

  const handleNextPage = () => {
    if (loading || safeCurrentPage >= safeTotalPages) return;
    onPageChange?.(safeCurrentPage + 1);
  };

  const handlePerPageChangeInternal = (event) => {
    const value = Number(event.target.value) || safePerPage;
    onPerPageChange?.(value);
  };

  const renderEmptyState = (
    <tr>
      <td colSpan="5" className="px-4 lg:px-6 py-12 text-center">
        <div className="text-gray-400">
          <p className="text-base lg:text-lg font-medium">Tidak ada data</p>
          <p className="text-sm">Belum ada pengguna yang terdaftar</p>
        </div>
      </td>
    </tr>
  );

  const renderSkeletonRow = () => (
    <tr className="border-b border-gray-200 last:border-0">
      <td className="px-4 lg:px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
            <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2" />
          </div>
        </div>
      </td>
      <td className="px-4 lg:px-6 py-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-24" />
      </td>
      <td className="px-4 lg:px-6 py-4">
        <div className="h-6 bg-gray-200 rounded-full animate-pulse w-32" />
      </td>
      <td className="px-4 lg:px-6 py-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-28" />
      </td>
      <td className="px-4 lg:px-6 py-4">
        <div className="h-8 bg-gray-200 rounded-lg animate-pulse w-24" />
      </td>
    </tr>
  );

  const renderLoadingState = (
    <>
      {[...Array(perPage)].map((_, index) => (
        <React.Fragment key={index}>{renderSkeletonRow()}</React.Fragment>
      ))}
    </>
  );

  const renderMobileSkeletonCard = () => (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
            <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2" />
          </div>
        </div>
      </div>
      <div className="space-y-2 mb-3">
        <div className="flex justify-between items-center">
          <div className="h-3 bg-gray-200 rounded animate-pulse w-12" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-20" />
        </div>
        <div className="flex justify-between items-center">
          <div className="h-3 bg-gray-200 rounded animate-pulse w-12" />
          <div className="h-6 bg-gray-200 rounded-full animate-pulse w-32" />
        </div>
        <div className="flex justify-between items-center">
          <div className="h-3 bg-gray-200 rounded animate-pulse w-24" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-28" />
        </div>
      </div>
      <div className="h-10 bg-gray-200 rounded-lg animate-pulse w-full" />
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-200 h-full flex flex-col overflow-hidden">
      {/* Table Header */}
      <div className="hidden md:block bg-gray-50 border-b border-gray-200 flex-shrink-0">
        <table className="w-full">
          <thead>
            <tr>
              <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs lg:text-sm font-semibold text-gray-700 w-2/5">
                Pengguna
              </th>
              <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs lg:text-sm font-semibold text-gray-700 w-1/6">
                Role
              </th>
              <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs lg:text-sm font-semibold text-gray-700 w-1/6">
                Status
              </th>
              <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs lg:text-sm font-semibold text-gray-700 w-1/6">
                Tanggal Daftar
              </th>
              <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs lg:text-sm font-semibold text-gray-700 w-1/6">
                Aksi
              </th>
            </tr>
          </thead>
        </table>
      </div>

      {/* Table Body */}
      <div className="flex-1 overflow-y-auto">
        {/* Desktop View */}
        <table className="hidden md:table w-full">
          <tbody>
            {loading
              ? renderLoadingState
              : users.length > 0
              ? users.map((user) => (
                  <UserTableRow
                    key={user.id}
                    user={user}
                    onViewDetail={onViewDetail}
                  />
                ))
              : renderEmptyState}
          </tbody>
        </table>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-3 p-4">
          {loading ? (
            <>
              {[...Array(perPage)].map((_, index) => (
                <React.Fragment key={index}>
                  {renderMobileSkeletonCard()}
                </React.Fragment>
              ))}
            </>
          ) : users.length > 0 ? (
            users.map((user) => {
              // Get verification status
              const getVerificationStatus = () => {
                if (user.role?.name === "Driver") {
                  return user.driver_detail?.verification_status;
                }
                if (user.role?.name === "Pengelola Wisata") {
                  return user.tour_manager_detail?.verification_status;
                }
                return null;
              };

              const verificationStatus = getVerificationStatus();

              // Normalize status for display
              const normalizeStatus = (status) => {
                if (!status) return null;
                const normalized = status.toString().trim().toLowerCase();
                
                if (["approve", "approved", "verified", "terverifikasi"].includes(normalized)) {
                  return "approved";
                }
                if (["pending", "menunggu verifikasi", "menunggu_verifikasi", "waiting"].includes(normalized)) {
                  return "pending";
                }
                if (["reject", "rejected", "ditolak"].includes(normalized)) {
                  return "rejected";
                }
                return normalized;
              };

              const statusKey = normalizeStatus(verificationStatus);
              
              const getStatusDisplay = () => {
                if (statusKey === "approved") return "Terverifikasi";
                if (statusKey === "pending") return "Menunggu Verifikasi";
                if (statusKey === "rejected") return "Ditolak";
                return "-";
              };

              const getStatusColor = () => {
                if (statusKey === "approved") return "bg-green-100 text-green-800";
                if (statusKey === "pending") return "bg-yellow-100 text-yellow-800";
                if (statusKey === "rejected") return "bg-red-100 text-red-800";
                return "bg-gray-100 text-gray-800";
              };

              // Format date
              const formatDate = (dateString) => {
                if (!dateString) return "-";
                const date = new Date(dateString);
                return date.toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                });
              };

              return (
                <div
                  key={user.id}
                  className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 font-semibold text-sm">
                          {user.fullname?.charAt(0) || "?"}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 truncate">
                          {user.fullname || "-"}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">Role:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {user.role?.name || "-"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">Status:</span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor()}`}
                      >
                        {getStatusDisplay()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">
                        Tanggal Daftar:
                      </span>
                      <span className="text-sm text-gray-900">
                        {formatDate(user.created_at)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onViewDetail(user.id)}
                    className="w-full px-4 py-2 bg-[#E8E8E8] text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Lihat Detail
                  </button>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center text-gray-400">
              <p className="text-base font-medium">Tidak ada data</p>
              <p className="text-sm">Belum ada pengguna yang terdaftar</p>
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      <div className="px-4 lg:px-6 py-4 border-t border-gray-200 bg-gray-50 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-gray-600">
          {effectiveTotalItems === 0
            ? "Tidak ada data untuk ditampilkan"
            : `Menampilkan ${displayStart}-${displayEnd} dari ${effectiveTotalItems} pengguna`}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Per halaman</span>
            <select
              value={safePerPage}
              onChange={handlePerPageChangeInternal}
              disabled={loading}
              className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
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
              onClick={handlePrevPage}
              disabled={loading || safeCurrentPage <= 1}
              className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                safeCurrentPage <= 1 || loading
                  ? "border-gray-200 text-gray-400 cursor-not-allowed bg-gray-100"
                  : "border-gray-300 text-gray-700 hover:bg-gray-100"
              }`}
            >
              Sebelumnya
            </button>
            <span className="text-sm text-gray-600">
              Hal {safeCurrentPage} dari {safeTotalPages}
            </span>
            <button
              type="button"
              onClick={handleNextPage}
              disabled={loading || safeCurrentPage >= safeTotalPages}
              className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                safeCurrentPage >= safeTotalPages || loading
                  ? "border-gray-200 text-gray-400 cursor-not-allowed bg-gray-100"
                  : "border-gray-300 text-gray-700 hover:bg-gray-100"
              }`}
            >
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserTable;
