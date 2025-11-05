import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import DashboardLayout from "../../../Components/Layouts/DashboardLayout";
import UserStatsSection from "../../../Components/Fragments/Dashboard/UserStatsSection";
import UserTableHeader from "../../../Components/Fragments/Dashboard/UserTableHeader";
import UserTable from "../../../Components/Fragments/Dashboard/UserTable";
import ProfileDropdown from "../../../Components/Fragments/Common/ProfileDropdown";
import ModalConfirmation from "../../../Components/Fragments/Modal/ModalConfirmation";
import ModalAddUser from "../../../Components/Fragments/Modal/ModalAddUser";
import ModalResponse from "../../../Components/Fragments/Modal/ModalResponse";
import { useAuth } from "../../../Hooks/Auth/useAuth";
import { getAllUsers } from "../../../Services/Dashboard/UserService";
import { createUser } from "../../../Services/Dashboard/UserService";
import { useActionModal } from "../../../Hooks/Dashboard/useActionModal";

const parseStatsFromResponse = (response) => {
  const data = response?.data;

  const statsSource =
    data?.stats || data?.raw?.stats || data?.raw?.statistics || null;

  const raw = data?.raw;
  const meta = data?.pagination || data?.meta || null;

  const totalUsers =
    statsSource?.totalUsers ??
    statsSource?.total_users ??
    statsSource?.total ??
    raw?.total_users ??
    raw?.total ??
    meta?.total ??
    meta?.total_items ??
    meta?.totalUsers ??
    meta?.total_count ??
    0;

  const pendingVerification =
    statsSource?.pendingVerification ??
    statsSource?.pending_verification ??
    statsSource?.pending ??
    raw?.stats?.pendingVerification ??
    raw?.stats?.pending ??
    raw?.statistics?.pending ??
    0;

  const verified =
    statsSource?.verified ??
    statsSource?.verified_count ??
    statsSource?.approved ??
    raw?.stats?.verified ??
    raw?.stats?.approved ??
    raw?.statistics?.verified ??
    0;

  return {
    totalUsers: Number(totalUsers) || 0,
    pendingVerification: Number(pendingVerification) || 0,
    verified: Number(verified) || 0,
  };
};

const formatStatusParam = (statusValue) => {
  if (!statusValue || statusValue === "all") return null;

  const normalized = statusValue.toString().trim().toLowerCase();

  if (["approve", "approved", "terverifikasi"].includes(normalized)) {
    return "approved";
  }

  if (
    [
      "pending",
      "menunggu verifikasi",
      "menunggu_verifikasi",
      "waiting",
    ].includes(normalized)
  ) {
    return "pending";
  }

  if (["reject", "rejected", "ditolak"].includes(normalized)) {
    return "rejected";
  }

  return normalized;
};

const DashboardUser = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const addUserModal = useActionModal();

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [serverErrors, setServerErrors] = useState(null);

  const [users, setUsers] = useState([]);
  const [globalStats, setGlobalStats] = useState({
    totalUsers: 0,
    pendingVerification: 0,
    verified: 0,
  });
  const [searchValue, setSearchValue] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    perPage: 10,
    totalPages: 1,
    totalItems: 0,
  });

  const { currentPage, perPage } = pagination;

  // Ambil data user dari API
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: perPage,
        per_page: perPage,
      };

      if (searchValue) params.q = searchValue;
      if (roleFilter !== "all") params.role = roleFilter;
      const statusParam = formatStatusParam(statusFilter);
      if (statusParam) params.status = statusParam;

      const response = await getAllUsers(params);

      if (response.success) {
        const userData = response.data?.users || [];
        setUsers(userData);

        const meta = response.data?.pagination;
        const raw = response.data?.raw;

        setPagination((prev) => {
          if (meta) {
            const perPageValue =
              meta.per_page ??
              meta.perPage ??
              meta.limit ??
              meta.page_size ??
              prev.perPage;

            const totalItemsValue =
              meta.total ??
              meta.total_items ??
              meta.totalUsers ??
              meta.total_count ??
              raw?.total ??
              raw?.total_users ??
              prev.totalItems ??
              userData.length;

            const totalPagesValue =
              meta.last_page ??
              meta.total_pages ??
              meta.totalPages ??
              (perPageValue
                ? Math.max(1, Math.ceil(totalItemsValue / perPageValue))
                : prev.totalPages);

            const currentValue =
              meta.current_page ??
              meta.currentPage ??
              meta.page ??
              prev.currentPage;

            const clampedCurrent = Math.max(
              1,
              Math.min(currentValue, totalPagesValue || 1)
            );

            return {
              currentPage: clampedCurrent,
              perPage: perPageValue,
              totalPages: Math.max(1, totalPagesValue || 1),
              totalItems: totalItemsValue,
            };
          }

          const derivedTotalItems =
            raw?.total ??
            raw?.total_users ??
            prev.totalItems ??
            userData.length;

          const perPageValue = prev.perPage || perPage || 10;
          const computedTotalPages =
            perPageValue && derivedTotalItems
              ? Math.max(1, Math.ceil(derivedTotalItems / perPageValue))
              : prev.totalPages;

          const clampedCurrent = Math.min(
            prev.currentPage,
            computedTotalPages || 1
          );

          return {
            currentPage: Math.max(1, clampedCurrent),
            perPage: perPageValue,
            totalPages: Math.max(1, computedTotalPages || 1),
            totalItems: derivedTotalItems,
          };
        });
      }
    } catch (error) {
      console.error("Gagal memuat data user:", error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, perPage, searchValue, roleFilter, statusFilter]);

  const fetchGlobalStats = useCallback(async () => {
    try {
      // Ambil total users, pending, dan approved secara paralel
      const [allResponse, pendingResponse, approvedResponse] =
        await Promise.all([
          getAllUsers({ page: 1, per_page: 1, limit: 1 }),
          getAllUsers({ page: 1, per_page: 1, limit: 1, status: "pending" }),
          getAllUsers({ page: 1, per_page: 1, limit: 1, status: "approved" }),
        ]);

      if (allResponse.success) {
        const parsedAll = parseStatsFromResponse(allResponse);

        // Ambil total dari pagination untuk pending dan approved
        const pendingTotal =
          pendingResponse?.data?.pagination?.total ??
          pendingResponse?.data?.meta?.total ??
          pendingResponse?.data?.raw?.total ??
          0;

        const approvedTotal =
          approvedResponse?.data?.pagination?.total ??
          approvedResponse?.data?.meta?.total ??
          approvedResponse?.data?.raw?.total ??
          0;

        setGlobalStats({
          totalUsers: parsedAll.totalUsers,
          pendingVerification: Number(pendingTotal) || 0,
          verified: Number(approvedTotal) || 0,
        });
      }
    } catch (error) {
      console.error("Gagal memuat statistik pengguna:", error);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    fetchGlobalStats();
  }, [fetchGlobalStats]);

  const handleSearch = (value) => {
    setSearchValue(value);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleRoleFilterChange = (value) => {
    setRoleFilter(value);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleStatusFilterChange = (value) => {
    setStatusFilter(value);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleAddUser = () => {
    setServerErrors(null);
    setShowAddUserModal(true);
  };

  const handleAddUserSubmit = async (userData) => {
    setServerErrors(null);
    addUserModal.confirm(async () => {
      try {
        await createUser(userData);
        setShowAddUserModal(false);
        setServerErrors(null);
        setPagination((prev) => ({ ...prev, currentPage: 1 }));
        fetchUsers();
        fetchGlobalStats();
        return true;
      } catch (error) {
        const fieldErrors = {};
        const apiErrors = error.response?.data?.errors;

        if (apiErrors && typeof apiErrors === "object") {
          if (apiErrors.email) {
            fieldErrors.email = Array.isArray(apiErrors.email)
              ? apiErrors.email[0]
              : apiErrors.email;
          }

          const phoneError = apiErrors.phone_number || apiErrors.phone;
          if (phoneError) {
            fieldErrors.phone_number = Array.isArray(phoneError)
              ? phoneError[0]
              : phoneError;
          }
        }

        const message =
          error.response?.data?.message ||
          error.message ||
          "Gagal menambahkan user";
        const lowered = message.toLowerCase();

        const isEmailDup =
          lowered.includes("email") &&
          (lowered.includes("sudah") ||
            lowered.includes("terdaftar") ||
            lowered.includes("exist") ||
            lowered.includes("already") ||
            lowered.includes("duplicate") ||
            lowered.includes("taken"));

        const isPhoneDup =
          (lowered.includes("phone") ||
            lowered.includes("nomor") ||
            lowered.includes("hp") ||
            lowered.includes("telepon")) &&
          (lowered.includes("sudah") ||
            lowered.includes("terdaftar") ||
            lowered.includes("exist") ||
            lowered.includes("already") ||
            lowered.includes("duplicate") ||
            lowered.includes("taken"));

        if (isEmailDup && !fieldErrors.email) {
          fieldErrors.email = "Email sudah terdaftar";
        }

        if (isPhoneDup && !fieldErrors.phone_number) {
          fieldErrors.phone_number = "Nomor HP sudah terdaftar";
        }

        if (Object.keys(fieldErrors).length > 0) {
          setServerErrors(fieldErrors);
          return false;
        }

        return message;
      }
    });
  };

  const handleViewDetail = (userId) => {
    navigate(`/dashboard/users/${userId}`);
  };

  const handlePageChange = (page) => {
    setPagination((prev) => ({
      ...prev,
      currentPage: Math.max(1, Math.min(page, prev.totalPages)),
    }));
  };

  const handlePerPageChange = (value) => {
    const parsed = Number(value) || 10;
    setPagination((prev) => ({
      ...prev,
      perPage: parsed,
      currentPage: 1,
    }));
  };

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  return (
    <>
      <DashboardLayout>
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-4 sm:mb-6 flex items-center justify-between gap-2">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 pl-12 lg:pl-0">
              <span>Dashboard Manajemen Pengguna</span>
            </h1>
            {user && (
              <ProfileDropdown
                user={user}
                showDashboard={true}
                onLogout={handleLogout}
              />
            )}
          </div>

          {/* Stats Section */}
          <div className="mb-4 sm:mb-6">
            <UserStatsSection stats={globalStats} />
          </div>

          {/* Table Header with Search and Filter */}
          <div className="mb-4 sm:mb-6">
            <UserTableHeader
              searchValue={searchValue}
              onSearch={handleSearch}
              roleFilter={roleFilter}
              onRoleFilterChange={handleRoleFilterChange}
              statusFilter={statusFilter}
              onStatusFilterChange={handleStatusFilterChange}
              onAddUser={handleAddUser}
            />
          </div>

          {/* User Table */}
          <div>
            <UserTable
              users={users}
              onViewDetail={handleViewDetail}
              loading={loading}
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              perPage={pagination.perPage}
              totalItems={pagination.totalItems}
              onPageChange={handlePageChange}
              onPerPageChange={handlePerPageChange}
            />
          </div>
        </div>
      </DashboardLayout>

      {/* Modal Konfirmasi Logout */}
      <ModalConfirmation
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={() => {
          window.location.href = "/logout";
        }}
        type="logout"
      />

      <ModalAddUser
        isOpen={showAddUserModal}
        onClose={() => {
          setShowAddUserModal(false);
          setServerErrors(null);
        }}
        onSubmit={handleAddUserSubmit}
        loading={addUserModal.loading}
        serverErrors={serverErrors}
      />

      <ModalResponse
        isOpen={addUserModal.isSuccessOpen}
        onClose={() => {
          addUserModal.closeSuccess();
          setShowAddUserModal(false);
        }}
        type="success"
        message="Pengguna berhasil ditambahkan!"
      />

      <ModalResponse
        isOpen={addUserModal.isErrorOpen}
        onClose={addUserModal.closeError}
        type="error"
        message={addUserModal.errorMessage}
      />
    </>
  );
};

export default DashboardUser;
