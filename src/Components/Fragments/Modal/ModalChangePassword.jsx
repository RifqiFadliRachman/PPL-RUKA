import React, { useState } from "react";
import { Lock, X } from "lucide-react";
import Input from "../../Elements/Inputs/Input";
import Button from "../../Elements/Buttons/Button";
import ModalResponse from "./ModalResponse";
import { useChangePassword } from "../../../Hooks/Profile/useChangePassword";

const ModalChangePassword = ({ isOpen, onClose, onSuccess }) => {
  const { change, loading } = useChangePassword();
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    newPasswordConfirmation: "",
  });
  const [errors, setErrors] = useState({});
  const [modal, setModal] = useState({
    isOpen: false,
    type: "success",
    message: "",
    errors: [],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.currentPassword) {
      newErrors.currentPassword = "Password saat ini harus diisi";
    }

    if (!formData.newPassword) {
      newErrors.newPassword = "Password baru harus diisi";
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = "Password baru minimal 8 karakter";
    }

    if (!formData.newPasswordConfirmation) {
      newErrors.newPasswordConfirmation = "Konfirmasi password harus diisi";
    } else if (formData.newPasswordConfirmation !== formData.newPassword) {
      newErrors.newPasswordConfirmation = "Konfirmasi password tidak sama";
    }

    if (
      formData.currentPassword === formData.newPassword &&
      formData.currentPassword
    ) {
      newErrors.newPassword =
        "Password baru harus berbeda dengan password saat ini";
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
      const response = await change(formData);

      setModal({
        isOpen: true,
        type: "success",
        message: response.message || "Password berhasil diubah!",
        errors: [],
      });

      setFormData({
        currentPassword: "",
        newPassword: "",
        newPasswordConfirmation: "",
      });

      setTimeout(() => {
        onClose();
        if (onSuccess) onSuccess();
      }, 1500);
    } catch (error) {
      const errorMessage = error.isValidationError
        ? error.message
        : error.message || "Gagal mengubah password. Silakan coba lagi.";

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

  const handleClose = () => {
    setFormData({
      currentPassword: "",
      newPassword: "",
      newPasswordConfirmation: "",
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-[9998] flex items-center justify-center overflow-hidden animate-fadeIn">
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
          onClick={handleClose}
          aria-hidden="true"
        />

        <div className="relative bg-white rounded-2xl shadow-2xl z-10 w-full max-w-md mx-4 animate-slideUp">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Ubah Password
              </h3>
            </div>
            <button
              onClick={handleClose}
              disabled={loading}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <Input
              id="currentPassword"
              name="currentPassword"
              type="password"
              label="Password Saat Ini"
              placeholder="Masukkan password saat ini"
              value={formData.currentPassword}
              onChange={handleChange}
              icon={Lock}
              error={errors.currentPassword}
              disabled={loading}
              required
            />

            <Input
              id="newPassword"
              name="newPassword"
              type="password"
              label="Password Baru"
              placeholder="Masukkan password baru (min. 8 karakter)"
              value={formData.newPassword}
              onChange={handleChange}
              icon={Lock}
              error={errors.newPassword}
              disabled={loading}
              required
            />

            <Input
              id="newPasswordConfirmation"
              name="newPasswordConfirmation"
              type="password"
              label="Konfirmasi Password Baru"
              placeholder="Masukkan ulang password baru"
              value={formData.newPasswordConfirmation}
              onChange={handleChange}
              icon={Lock}
              error={errors.newPasswordConfirmation}
              disabled={loading}
              required
            />

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="ghost"
                onClick={handleClose}
                disabled={loading}
                className="flex-1"
              >
                Batal
              </Button>
              <Button
                type="submit"
                variant="primary"
                loading={loading}
                disabled={loading}
                className="flex-1"
              >
                Simpan
              </Button>
            </div>
          </form>
        </div>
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

export default ModalChangePassword;
