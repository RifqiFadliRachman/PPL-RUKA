import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Camera, Edit, Lock } from "lucide-react";
import Navbar from "../../Components/Fragments/Common/Navbar";
import ProfileInfoSection from "../../Components/Fragments/Profile/ProfileInfoSection";
import ProfileAddressSection from "../../Components/Fragments/Profile/ProfileAddressSection";
import ModalChangePassword from "../../Components/Fragments/Modal/ModalChangePassword";
import ModalResponse from "../../Components/Fragments/Modal/ModalResponse";
import { PageLoader } from "../../Components/Elements/Common/Loading";
import { useProfile } from "../../Hooks/Profile/useProfile";
import { useUploadPhoto } from "../../Hooks/Profile/useUploadPhoto";
import { validateImage, getImagePreview } from "../../Utils/imageUtils";

const EditProfilePage = () => {
  const navigate = useNavigate();
  const { user, loading, refetch } = useProfile();
  const { upload, loading: uploadLoading } = useUploadPhoto();
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [modal, setModal] = useState({
    isOpen: false,
    type: "success",
    message: "",
    errors: [],
  });

  const handleSuccess = () => {
    refetch();
    setIsEditing(false);
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateImage(file);
    if (!validation.valid) {
      setModal({
        isOpen: true,
        type: "error",
        message: "File tidak valid",
        errors: validation.errors,
      });
      return;
    }

    try {
      await getImagePreview(file);

      const response = await upload(file);

      setModal({
        isOpen: true,
        type: "success",
        message: response.message || "Foto profil berhasil diupload!",
        errors: [],
      });

      refetch();
    } catch (error) {
      const errorMessage = error.isValidationError
        ? error.message
        : error.message || "Gagal upload foto profil. Silakan coba lagi.";

      const errorList =
        error.isValidationError && error.allErrors ? error.allErrors : [];

      setModal({
        isOpen: true,
        type: "error",
        message: errorMessage,
        errors: errorList,
      });
    }

    e.target.value = "";
  };

  const getInitials = (name) => {
    if (!name) return "U";
    const words = name.split(" ");
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  if (loading) {
    return <PageLoader message="Memuat profile..." />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        {/* Header dengan gradient */}
        <div className="bg-gradient-to-r from-[#C1EBE2] via-[#ACC5E5] to-[#A4AFDE] h-48 rounded-t-2xl shadow-md"></div>

        {/* Content Card */}
        <div className="bg-white rounded-b-2xl shadow-lg -mt-32 relative">
          {/* Profile Photo & Name Section */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 px-8 pt-8 pb-6 border-b border-gray-100">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center shadow-md overflow-hidden border-4 border-white">
                {user?.photo_profile_url &&
                user.photo_profile !== "default.png" ? (
                  <img
                    src={user.photo_profile_url}
                    alt={user.fullname}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-primary flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">
                      {getInitials(user?.fullname)}
                    </span>
                  </div>
                )}
              </div>

              <label
                htmlFor="photo-upload"
                className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
              >
                {uploadLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                ) : (
                  <Camera size={24} className="text-white" />
                )}
                <input
                  type="file"
                  id="photo-upload"
                  className="hidden"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handlePhotoUpload}
                  disabled={uploadLoading}
                />
              </label>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-xl font-bold text-gray-900">
                {user?.fullname || "Nama Pengguna"}
              </h2>
              <p className="text-sm text-gray-500">
                {user?.role?.name || "Wisatawan"}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowPasswordModal(true)}
                className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
              >
                <Lock size={18} />
                <span className="hidden sm:inline">Ubah Password</span>
              </button>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 px-4 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all font-medium"
              >
                <Edit size={18} />
                {isEditing ? "Batal" : "Ubah"}
              </button>
            </div>
          </div>

          {/* Informasi Pribadi Section */}
          <ProfileInfoSection
            user={user}
            isEditing={isEditing}
            onSuccess={handleSuccess}
          />

          {/* Alamat Section */}
          <ProfileAddressSection
            user={user}
            isEditing={isEditing}
            onSuccess={handleSuccess}
          />
        </div>
      </div>

      <ModalChangePassword
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSuccess={() => refetch()}
      />

      <ModalResponse
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        onConfirm={() => setModal({ ...modal, isOpen: false })}
        type={modal.type}
        message={modal.message}
        errors={modal.errors}
      />
    </div>
  );
};

export default EditProfilePage;
