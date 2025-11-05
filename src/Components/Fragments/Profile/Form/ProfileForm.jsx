import React, { useState, useEffect } from "react";
import { Mail, User, Phone, MapPin, Calendar, Users } from "lucide-react";
import Input from "../../../Elements/Inputs/Input";
import Button from "../../../Elements/Buttons/Button";
import { useEditProfile } from "../../../../Hooks/Profile/useEditProfile";
import ModalResponse from "../../Modal/ModalResponse";

const ProfileForm = ({ user, onSuccess }) => {
  const { editProfile, loading } = useEditProfile();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone_number: "",
    address: "",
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
        address: user.address || "",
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

    if (!formData.fullname.trim()) {
      newErrors.fullname = "Nama lengkap harus diisi";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email harus diisi";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (!formData.phone_number.trim()) {
      newErrors.phone_number = "Nomor telepon harus diisi";
    } else if (!/^[0-9]{10,13}$/.test(formData.phone_number)) {
      newErrors.phone_number = "Nomor telepon tidak valid (10-13 digit)";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Alamat harus diisi";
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
        ...formData,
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
        onSuccess(response.user);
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
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          id="fullname"
          name="fullname"
          type="text"
          label="Nama Lengkap"
          placeholder="Masukkan nama lengkap"
          value={formData.fullname}
          onChange={handleChange}
          icon={User}
          error={errors.fullname}
          disabled={loading}
          required
        />

        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="nama@email.com"
          value={formData.email}
          onChange={handleChange}
          icon={Mail}
          error={errors.email}
          disabled={loading}
          required
        />

        <Input
          id="phone_number"
          name="phone_number"
          type="tel"
          label="Nomor Telepon"
          placeholder="08123456789"
          value={formData.phone_number}
          onChange={handleChange}
          icon={Phone}
          error={errors.phone_number}
          disabled={loading}
          required
        />

        <Input
          id="address"
          name="address"
          type="text"
          label="Alamat"
          placeholder="Masukkan alamat lengkap"
          value={formData.address}
          onChange={handleChange}
          icon={MapPin}
          error={errors.address}
          disabled={loading}
          required
        />

        <div>
          <label className="block text-sm font-semibold text-primary mb-2">
            Tanggal Lahir
          </label>
          <input
            type="date"
            name="birthdate"
            value={formData.birthdate}
            onChange={handleChange}
            disabled={loading}
            className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-primary mb-2">
            Jenis Kelamin
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            disabled={loading}
            className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all bg-white"
          >
            <option value="">Pilih jenis kelamin</option>
            <option value="pria">Pria</option>
            <option value="wanita">Wanita</option>
          </select>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            disabled={loading}
            fullWidth
          >
            Simpan Perubahan
          </Button>
        </div>
      </form>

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

export default ProfileForm;
