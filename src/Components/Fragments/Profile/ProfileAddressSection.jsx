import React, { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import Button from "../../Elements/Buttons/Button";
import { useEditProfile } from "../../../Hooks/Profile/useEditProfile";
import ModalResponse from "../Modal/ModalResponse";

const ProfileAddressSection = ({ user, isEditing, onSuccess }) => {
  const { editProfile, loading } = useEditProfile();
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [modal, setModal] = useState({
    isOpen: false,
    type: "success",
    message: "",
    errors: [],
  });

  useEffect(() => {
    if (user) {
      setAddress(user.address || "");
    }
  }, [user]);

  const handleChange = (e) => {
    setAddress(e.target.value);
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!address.trim()) {
      setError("Alamat harus diisi");
      return;
    }

    try {
      const response = await editProfile({
        fullname: user.fullname,
        email: user.email,
        phone_number: user.phone_number,
        address: address,
        birthdate: user.birthdate || null,
        gender: user.gender || null,
      });

      setModal({
        isOpen: true,
        type: "success",
        message: response.message || "Alamat berhasil diperbarui!",
        errors: [],
      });

      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 1500);
      }
    } catch (error) {
      const errorMessage = error.isValidationError
        ? error.message
        : error.message || "Gagal memperbarui alamat. Silakan coba lagi.";

      const errorList =
        error.isValidationError && error.allErrors ? error.allErrors : [];

      setModal({
        isOpen: true,
        type: "error",
        message: errorMessage,
        errors: errorList,
      });
    }
  };

  return (
    <>
      <div className="p-8 border-t border-gray-100">
        <h3 className="text-lg font-bold text-primary mb-6">Alamat</h3>

        <form onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Alamat Lengkap
            </label>
            {isEditing ? (
              <textarea
                name="address"
                value={address}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                placeholder="Masukkan alamat lengkap"
              />
            ) : (
              <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-600 min-h-[100px]">
                {user?.address || "-"}
              </div>
            )}
            {error && <p className="mt-1 text-xs text-error">{error}</p>}
          </div>

          {isEditing && (
            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                variant="primary"
                loading={loading}
                disabled={loading}
                className="px-8"
              >
                Simpan Perubahan
              </Button>
            </div>
          )}
        </form>
      </div>

      <ModalResponse
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        onConfirm={() => setModal({ ...modal, isOpen: false })}
        type={modal.type}
        message={modal.message}
        errors={modal.errors}
      />
    </>
  );
};

export default ProfileAddressSection;
