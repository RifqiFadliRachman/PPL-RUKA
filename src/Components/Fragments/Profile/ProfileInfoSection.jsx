import React, { useState, useEffect } from "react";
import Button from "../../Elements/Buttons/Button";
import { useEditProfile } from "../../../Hooks/Profile/useEditProfile";
import ModalResponse from "../Modal/ModalResponse";

const ProfileInfoSection = ({ user, isEditing, onSuccess }) => {
  const { editProfile, loading } = useEditProfile();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone_number: "",
    birthdate: "",
    gender: "",
  });
  const [errors, setErrors] = useState({});
  const [modal, setModal] = useState({
    isOpen: false,
    type: "success",
    message: "",
    errors: [],
  });

  useEffect(() => {
    if (user) {
      setFormData({
        fullname: user.fullname || "",
        email: user.email || "",
        phone_number: user.phone_number || "",
        birthdate: user.birthdate || "",
        gender: user.gender || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullname.trim())
      newErrors.fullname = "Nama lengkap harus diisi";
    if (!formData.email.trim()) {
      newErrors.email = "Email harus diisi";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }
    if (
      formData.phone_number &&
      !/^[0-9]{10,13}$/.test(formData.phone_number)
    ) {
      newErrors.phone_number = "Nomor telepon tidak valid (10-13 digit)";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const response = await editProfile({
        fullname: formData.fullname,
        email: formData.email,
        phone_number: formData.phone_number,
        address: user.address,
        birthdate: formData.birthdate || null,
        gender: formData.gender || null,
      });

      setModal({
        isOpen: true,
        type: "success",
        message: response.message || "Profile berhasil diperbarui!",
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
        : error.message || "Gagal memperbarui profile. Silakan coba lagi.";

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
      <div className="p-8">
        <h3 className="text-lg font-bold text-primary mb-6">
          Informasi Pribadi
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nama Lengkap */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Lengkap
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  placeholder="Masukkan nama lengkap"
                />
              ) : (
                <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-600">
                  {user?.fullname || "-"}
                </div>
              )}
              {errors.fullname && (
                <p className="mt-1 text-xs text-error">{errors.fullname}</p>
              )}
            </div>

            {/* Tanggal Lahir */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tanggal Lahir
              </label>
              {isEditing ? (
                <input
                  type="date"
                  name="birthdate"
                  value={formData.birthdate}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                />
              ) : (
                <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-600">
                  {user?.birthdate
                    ? new Date(user.birthdate).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "-"}
                </div>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  placeholder="nama@email.com"
                />
              ) : (
                <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-600">
                  {user?.email || "-"}
                </div>
              )}
              {errors.email && (
                <p className="mt-1 text-xs text-error">{errors.email}</p>
              )}
            </div>

            {/* Nomor Telepon */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nomor Telepon
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  placeholder="08123456789"
                />
              ) : (
                <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-600">
                  {user?.phone_number || "-"}
                </div>
              )}
              {errors.phone_number && (
                <p className="mt-1 text-xs text-error">{errors.phone_number}</p>
              )}
            </div>

            {/* Kata Sandi - Read Only */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kata Sandi
              </label>
              <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-400">
                ••••••••••••
              </div>
            </div>

            {/* Jenis Kelamin */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jenis Kelamin
              </label>
              {isEditing ? (
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all bg-white"
                >
                  <option value="">Pilih jenis kelamin</option>
                  <option value="pria">Pria</option>
                  <option value="wanita">Wanita</option>
                </select>
              ) : (
                <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-600 capitalize">
                  {user?.gender || "-"}
                </div>
              )}
            </div>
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

export default ProfileInfoSection;
