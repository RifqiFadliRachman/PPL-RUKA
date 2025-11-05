import React, { useState } from "react";
import { useAuth } from "../../../Hooks/Auth/useAuth";
import Navbar from "../../../Components/Fragments/Common/Navbar";
import DashboardProfileForm from "../../../Components/Fragments/Dashboard/DashboardProfileForm";
import Button from "../../../Components/Elements/Buttons/Button";
import ModalResponse from "../../../Components/Fragments/Modal/ModalResponse";
import { Edit3, Camera } from "lucide-react";

const DashboardProfile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    title: "",
    message: "",
  });

  const handleSave = () => {
    console.log("Data disimpan!");
    setIsEditing(false);
    setModalConfig({
      isOpen: true,
      title: "Data Berhasil Diubah",
      message: "Perubahan data Anda telah disimpan dengan sukses.",
    });
  };

  const handleCloseModal = () => {
    setModalConfig({ ...modalConfig, isOpen: false });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="mt-20 w-full bg-gradient-to-r from-[#C1EBE2] via-[#ACC5E5] to-[#A4AFDE] h-52 rounded-t-4xl shadow-md"></div>
        <div className="bg-white rounded-b-xl shadow-lg -mt-32 p-10">
          <div className="flex items-center pb-6 mb-6 border-b border-gray-100">
            <div className="relative mr-6">
              <label
                htmlFor="photo-upload"
                className={isEditing ? "cursor-pointer" : ""}
              >
                <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 text-gray-400"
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
                {isEditing && (
                  <div className="absolute inset-0 bg-black bg-opacity-40 rounded-full flex items-center justify-center">
                    <Camera size={32} className="text-white" />
                  </div>
                )}
              </label>
              {isEditing && (
                <input type="file" id="photo-upload" className="hidden" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {user?.name || "Nama Pengguna"}
              </h2>
              <p className="text-gray-500 text-sm">Wisatawan</p>
            </div>
          </div>

          <div className="flex justify-end items-center mb-6">
            {isEditing ? (
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Batal
                </Button>
                <Button onClick={handleSave}>Simpan</Button>
              </div>
            ) : (
              <Button
                variant="outline"
                onClick={() => setIsEditing(true)}
                icon={Edit3}
                className="border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                Ubah
              </Button>
            )}
          </div>
          <DashboardProfileForm user={user} isEditing={isEditing} />
        </div>
      </div>

      <ModalResponse
        isOpen={modalConfig.isOpen}
        onClose={handleCloseModal}
        onConfirm={handleCloseModal}
        type="custom-success"
        titleOverride={modalConfig.title}
        message={modalConfig.message}
        confirmText="Lanjutkan"
        autoClose={true}
        countdownSeconds={3}
      />
    </div>
  );
};

export default DashboardProfile;
