import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import DashboardLayout from "../../../Components/Layouts/DashboardLayout";
import {
  ArrowLeft,
  Trash2,
  CheckCircle,
  XCircle,
  Mail,
  Phone,
  MapPin,
  Calendar,
} from "lucide-react";
import Button from "../../../Components/Elements/Buttons/Button";
import ProfileDropdown from "../../../Components/Fragments/Common/ProfileDropdown";
import ModalConfirmation from "../../../Components/Fragments/Modal/ModalConfirmation";
import ModalResponse from "../../../Components/Fragments/Modal/ModalResponse";
import { useAuth } from "../../../Hooks/Auth/useAuth";
import ProfileCard from "../../../Components/Fragments/Dashboard/Card/ProfileCard";
import VehicleInfoCard from "../../../Components/Fragments/Dashboard/Card/VehicleInfoCard";
import VerificationDocumentCard from "../../../Components/Fragments/Dashboard/Card/VerificationDocumentCard";
import EditUserForm from "../../../Components/Fragments/Dashboard/EditUserForm";
import { useActionModal } from "../../../Hooks/Dashboard/useActionModal";
import { getUserDetail } from "../../../Services/Dashboard/UserService";
import { updateUser } from "../../../Services/Dashboard/UserService";
import { deleteUser } from "../../../Services/Dashboard/UserService";
import Loading from "../../../Components/Elements/Common/Loading";
import { approveDriver } from "../../../Services/Dashboard/UserService";
import { rejectDriver } from "../../../Services/Dashboard/UserService";
import { getVerificationStatus } from "../../../Utils/userHelper";
import { approveTourManager } from "../../../Services/Dashboard/UserService";
import { rejectTourManager } from "../../../Services/Dashboard/UserService";
import { getDocumentUrl } from "../../../Utils/documentHelper";

const DashboardDetailUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  // State
  const [userDetail, setUserDetail] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const showVerificationActions = true;

  // Modal hooks
  const editModal = useActionModal();
  const deleteModal = useActionModal();
  const rejectModal = useActionModal();
  const verifyModal = useActionModal();

  // Fetch detail user
  useEffect(() => {
    const fetchUserDetail = async () => {
      try {
        const result = await getUserDetail(id);
        setUserDetail(result.data);
      } catch (error) {
        console.error("Gagal mengambil detail user:", error);
      } finally {
        setLoadingUser(false);
      }
    };

    fetchUserDetail();
  }, [id]);

  // Handlers
  const handleBack = () => navigate("/dashboard/users");
  const handleEdit = () => {
    editModal.open();
  };
  const handleCancelEdit = () => setIsEditing(false);
  const handleEditFormSubmit = async (data) => {
    if (editModal.loading) return;

    await editModal.confirm(async () => {
      try {
        await updateUser(userDetail.id, data);
        const updatedUser = await getUserDetail(id);
        setUserDetail(updatedUser.data);
        setIsEditing(false);
        return true;
      } catch (error) {
        console.error("❌ Gagal update user:", error);
        return (
          error?.response?.data?.message ||
          error?.message ||
          "Gagal memperbarui user"
        );
      }
    });
  };

  const handleConfirmSave = () => {
    setIsEditing(true);
    editModal.close();
  };

  const handleDelete = () => deleteModal.open();
  const handleConfirmDelete = () => {
    deleteModal.confirm(async () => {
      await deleteUser(userDetail.id);
      return true;
    });
  };

  useEffect(() => {
    if (deleteModal.isSuccessOpen) {
      const timer = setTimeout(() => {
        deleteModal.closeSuccess();
        navigate("/dashboard/users");
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [deleteModal, navigate]);

  const handleReject = () => rejectModal.open();
  const handleConfirmReject = () => {
    rejectModal.confirm(async () => {
      try {
        const reason = "Dokumen tidak valid";

        let res;
        if (userDetail?.role?.name === "Driver") {
          res = await rejectDriver(userDetail.id, reason);
        } else if (userDetail?.role?.name === "Pengelola Wisata") {
          res = await rejectTourManager(userDetail.id, reason);
        }

        console.log("✅ Rejected:", res);

        // 🔄 Refresh data setelah reject
        const updatedUser = await getUserDetail(userDetail.id);
        setUserDetail(updatedUser.data);

        return true;
      } catch (err) {
        console.error("❌ Gagal reject:", err);
        return err.message || "Gagal menolak verifikasi pengguna";
      }
    });
  };

  const handleVerify = () => verifyModal.open();
  const handleConfirmVerify = () => {
    verifyModal.confirm(async () => {
      try {
        let res;

        if (userDetail?.role?.name === "Driver") {
          res = await approveDriver(userDetail.id);
        } else if (userDetail?.role?.name === "Pengelola Wisata") {
          res = await approveTourManager(userDetail.id);
        }

        console.log("✅ Approved:", res);

        // Refresh data user
        const updatedUser = await getUserDetail(userDetail.id);
        setUserDetail(updatedUser.data);

        return true;
      } catch (err) {
        console.error("❌ Gagal approve:", err);
        return err.message || "Gagal verifikasi pengguna";
      }
    });
  };

  const handleViewDocument = (docType) => {
    const driverDetail = userDetail?.driver_detail;
    const tourManagerDetail = userDetail?.tour_manager_detail;
    const role = userDetail?.role?.name;
    const userId = userDetail?.id;

    let filename = null;

    switch (docType) {
      case "ktp":
        filename = driverDetail?.ktp_file || tourManagerDetail?.ktp_file;
        break;
      case "sim":
        filename = driverDetail?.sim_file;
        break;
      case "stnk":
        filename = driverDetail?.stnk_file;
        break;
      case "business_license":
        alert(
          `Nomor Izin Usaha: ${tourManagerDetail?.business_license_number}`
        );
        return;
      default:
        filename = null;
    }

    if (!filename) {
      console.warn(`Dokumen ${docType} tidak ditemukan`);
      return;
    }

    const fileUrl = getDocumentUrl(role, userId, docType, filename);
    if (fileUrl) {
      window.open(fileUrl, "_blank");
    } else {
      console.warn("URL dokumen tidak valid");
    }
  };

  const handleLogout = () => setShowLogoutModal(true);

  const simpleDetailRoles = new Set(["Wisatawan", "Customer Service", "Admin"]);
  const isSimpleDetailRole = simpleDetailRoles.has(userDetail?.role?.name);

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      : "-";

  const TravelerInfoRow = ({ icon, label, value }) => (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-gray-400">{icon}</span>
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          {label}
        </p>
        <p className="text-sm font-medium text-gray-900 break-words">
          {value || "-"}
        </p>
      </div>
    </div>
  );

  const documents = [];

  if (userDetail?.role?.name === "Driver" && userDetail?.driver_detail) {
    if (userDetail.driver_detail.ktp_file) {
      documents.push({
        id: "ktp",
        name: "KTP",
        type: "ktp",
        url: userDetail.driver_detail.ktp_file,
      });
    }
    if (userDetail.driver_detail.sim_file) {
      documents.push({
        id: "sim",
        name: "SIM",
        type: "sim",
        url: userDetail.driver_detail.sim_file,
      });
    }
    if (userDetail.driver_detail.stnk_file) {
      documents.push({
        id: "stnk",
        name: "STNK",
        type: "stnk",
        url: userDetail.driver_detail.stnk_file,
      });
    }
  }

  if (
    userDetail?.role?.name === "Pengelola Wisata" &&
    userDetail?.tour_manager_detail
  ) {
    if (userDetail.tour_manager_detail.ktp_file) {
      documents.push({
        id: "ktp",
        name: "KTP",
        type: "ktp",
        url: userDetail.tour_manager_detail.ktp_file,
      });
    }
    if (userDetail.tour_manager_detail.business_license_number) {
      documents.push({
        id: "business_license",
        name: "Nomor Izin Usaha",
        type: "business_license",
        text: userDetail.tour_manager_detail.business_license_number,
      });
    }
  }

  // Fallback ketika loading
  if (loadingUser) {
    return (
      <DashboardLayout>
        <Loading message="Memuat detail pengguna" size="md" centered={true} />
      </DashboardLayout>
    );
  }

  // Fallback jika data tidak ditemukan
  if (!userDetail) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-full">
          <p className="text-gray-500">Data pengguna tidak ditemukan</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <style>{`
        .detail-user-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .detail-user-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .detail-user-scrollbar::-webkit-scrollbar-thumb {
          background: #000000;
          border-radius: 10px;
        }
        .detail-user-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #1f2937;
        }
      `}</style>

      <div className="p-3 sm:p-4 lg:p-5 h-full overflow-y-auto detail-user-scrollbar">
        {/* Header Top */}
        <div className="mb-3 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-colors"
            aria-label="Kembali"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          {user && (
            <ProfileDropdown
              user={user}
              showDashboard={true}
              onLogout={handleLogout}
            />
          )}
        </div>

        {/* Header Title */}
        <div className="mb-3 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Detail Pengguna</h1>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={handleEdit}
              className="!border-gray-300 !text-gray-700 hover:!bg-gray-50 !py-2 !px-3 !text-sm"
            >
              Edit Data
            </Button>
            <Button
              onClick={handleDelete}
              icon={Trash2}
              className="!bg-black hover:!bg-gray-800 !py-2 !px-3 !text-sm"
            >
              Hapus
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-6 items-start">
          {isSimpleDetailRole ? (
            <>
              <div
                className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8 flex flex-col items-center text-center gap-4"
                style={{ fontFamily: '"Poppins", sans-serif' }}
              >
                <div className="w-28 h-28 rounded-full bg-gray-100 border-4 border-gray-200 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-14 w-14 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {userDetail.fullname || "-"}
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-semibold">
                  {userDetail?.role?.name || "-"}
                </span>
              </div>

              <div
                className="flex flex-col gap-4"
                style={{ fontFamily: '"Poppins", sans-serif' }}
              >
                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Informasi Akun
                  </h3>
                  <div className="space-y-4">
                    <TravelerInfoRow
                      icon={<Mail size={18} />}
                      label="Email"
                      value={userDetail.email}
                    />
                    <TravelerInfoRow
                      icon={<Phone size={18} />}
                      label="Telepon"
                      value={userDetail.phone_number}
                    />
                    <TravelerInfoRow
                      icon={<MapPin size={18} />}
                      label="Alamat"
                      value={userDetail.address}
                    />
                    <TravelerInfoRow
                      icon={<Calendar size={18} />}
                      label="Tanggal Daftar"
                      value={formatDate(userDetail.created_at)}
                    />
                  </div>
                </div>

                {isEditing && (
                  <EditUserForm
                    initialData={userDetail}
                    onCancel={handleCancelEdit}
                    onSubmit={handleEditFormSubmit}
                  />
                )}
              </div>
            </>
          ) : (
            <>
              <div className="self-start">
                <ProfileCard
                  name={userDetail.fullname}
                  role={userDetail.role}
                  status={getVerificationStatus(userDetail)}
                  email={userDetail.email}
                  phone={userDetail.phone_number}
                  address={userDetail.address}
                  totalCourses={
                    userDetail?.role?.name === "Driver"
                      ? userDetail.driver_detail?.number_of_seats
                      : null
                  }
                  companyName={
                    userDetail?.role?.name === "Pengelola Wisata"
                      ? userDetail.tour_manager_detail?.company_name
                      : null
                  }
                  officeAddress={
                    userDetail?.role?.name === "Pengelola Wisata"
                      ? userDetail.tour_manager_detail?.office_address
                      : null
                  }
                  createdAt={userDetail.created_at}
                />
              </div>

              <div className="lg:col-span-1 space-y-4">
                {isEditing && (
                  <EditUserForm
                    initialData={userDetail}
                    onCancel={handleCancelEdit}
                    onSubmit={handleEditFormSubmit}
                  />
                )}

                {userDetail?.role?.name === "Driver" &&
                  userDetail?.driver_detail && (
                    <VehicleInfoCard
                      type={userDetail.driver_detail?.vehicle_category}
                      brand={userDetail.driver_detail?.vehicle_model}
                      plateNumber={
                        userDetail.driver_detail?.vehicle_registration_number
                      }
                    />
                  )}

                <VerificationDocumentCard
                  documents={documents}
                  onView={handleViewDocument}
                />

                {showVerificationActions &&
                  ((userDetail?.role?.name === "Driver" &&
                    userDetail?.driver_detail?.verification_status ===
                      "pending") ||
                    (userDetail?.role?.name === "Pengelola Wisata" &&
                      userDetail?.tour_manager_detail?.verification_status ===
                        "pending")) && (
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
                      <h3 className="text-base font-bold text-gray-900 mb-1">
                        Aksi Verifikasi
                      </h3>
                      <p className="text-xs text-gray-600 mb-3">
                        Tinjau informasi di atas dan lakukan verifikasi
                      </p>
                      <div className="flex gap-2">
                        <Button
                          onClick={handleReject}
                          icon={XCircle}
                          className="flex-1 !bg-[#E33629] hover:!bg-[#c92d21] !py-2 !text-sm"
                        >
                          Tolak
                        </Button>
                        <Button
                          onClick={handleVerify}
                          icon={CheckCircle}
                          className="flex-1 !bg-[#4F6AC7] hover:!bg-[#3d5391] !py-2 !text-sm"
                        >
                          Verifikasi
                        </Button>
                      </div>
                    </div>
                  )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Edit */}
      <ModalConfirmation
        isOpen={editModal.isOpen}
        onClose={editModal.close}
        onConfirm={handleConfirmSave}
        type="default"
        title="Konfirmasi Edit Profil"
        message="Anda yakin ingin mengubah Informasi Pengguna?"
        confirmText="Konfirmasi"
        cancelText="Batal"
        loading={editModal.loading}
      />
      <ModalResponse
        isOpen={editModal.isSuccessOpen}
        onClose={editModal.closeSuccess}
        type="success"
        message="Berhasil Mengubah Informasi Pengguna!"
      />
      <ModalResponse
        isOpen={editModal.isErrorOpen}
        onClose={editModal.closeError}
        type="error"
        message={editModal.errorMessage || "Gagal Mengubah Informasi Pengguna"}
      />

      {/* Delete */}
      <ModalConfirmation
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.close}
        onConfirm={handleConfirmDelete}
        type="delete"
        title="Hapus Data Pengguna"
        message="Tindakan ini tidak dapat dibatalkan."
        confirmText="Hapus"
        cancelText="Batal"
        loading={deleteModal.loading}
      />
      <ModalResponse
        isOpen={deleteModal.isSuccessOpen}
        onClose={() => {
          deleteModal.closeSuccess();
          navigate("/dashboard/users");
        }}
        type="success"
        message="Berhasil Menghapus Data Pengguna!"
      />

      {/* Tolak */}
      <ModalConfirmation
        isOpen={rejectModal.isOpen}
        onClose={rejectModal.close}
        onConfirm={handleConfirmReject}
        type="delete"
        title="Konfirmasi Tolak"
        message="Pengguna tidak akan mendapatkan akses penuh setelah ditolak."
        confirmText="Tolak"
        cancelText="Batal"
        loading={rejectModal.loading}
      />
      <ModalResponse
        isOpen={rejectModal.isSuccessOpen}
        onClose={rejectModal.closeSuccess}
        type="success"
        message="Berhasil Menolak Verifikasi Pengguna!"
      />

      {/* Verifikasi */}
      <ModalConfirmation
        isOpen={verifyModal.isOpen}
        onClose={verifyModal.close}
        onConfirm={handleConfirmVerify}
        type="default"
        title="Konfirmasi Verifikasi"
        message="Pengguna akan mendapatkan akses penuh setelah diverifikasi."
        confirmText="Verifikasi"
        cancelText="Batal"
        loading={verifyModal.loading}
      />
      <ModalResponse
        isOpen={verifyModal.isSuccessOpen}
        onClose={verifyModal.closeSuccess}
        type="success"
        message="Berhasil Memverifikasi Pengguna!"
      />

      {/* Logout */}
      <ModalConfirmation
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={() => {
          window.location.href = "/logout";
        }}
        type="logout"
      />
    </DashboardLayout>
  );
};

export default DashboardDetailUser;
