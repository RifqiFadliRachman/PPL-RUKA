import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Mail, Lock, User, UserPlus, Phone, MapPin } from "lucide-react";
import Input from "../../../Elements/Inputs/Input";
import Button from "../../../Elements/Buttons/Button";
import ModalResponse from "../../Modal/ModalResponse";
import { useRegister } from "../../../../Hooks/Auth/useRegister";
import { useGoogleAuth } from "../../../../Hooks/Auth/useGoogleAuth";

const RegisterForm = () => {
  const navigate = useNavigate();
  const { register, loading } = useRegister();
  const { initiateGoogleLogin, loading: googleLoading } = useGoogleAuth();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    password_confirmation: "",
    phone_number: "",
    address: "",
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
    if (!formData.fullname) newErrors.fullname = "Nama lengkap harus diisi";
    if (!formData.email) {
      newErrors.email = "Email harus diisi";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }
    if (!formData.password) {
      newErrors.password = "Password harus diisi";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password minimal 8 karakter";
    }
    if (formData.password !== formData.password_confirmation) {
      newErrors.password_confirmation = "Konfirmasi password tidak sama";
    }
    if (!formData.phone_number) {
      newErrors.phone_number = "Nomor telepon harus diisi";
    } else if (!/^[0-9]{10,13}$/.test(formData.phone_number)) {
      newErrors.phone_number = "Nomor telepon tidak valid (10-13 digit)";
    }
    if (!formData.address) newErrors.address = "Alamat harus diisi";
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
      const response = await register(formData);

      setModal({
        isOpen: true,
        type: "success",
        message:
          response.message ||
          "Pendaftaran berhasil! Silakan login dengan akun Anda.",
        errors: [],
      });
    } catch (error) {
      const errorMessage = error.isValidationError
        ? error.message
        : error.message || "Pendaftaran gagal. Silakan coba lagi.";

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

  const handleModalConfirm = () => {
    setModal({ ...modal, isOpen: false });
    if (modal.type === "success") {
      navigate("/login");
    }
  };

  const handleGoogleRegister = async () => {
    try {
      await initiateGoogleLogin();
    } catch (error) {
      setModal({
        isOpen: true,
        type: "error",
        message:
          error.message || "Gagal daftar dengan Google. Silakan coba lagi.",
        errors: [],
      });
    }
  };

  const isLoading = loading || googleLoading;

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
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
        />

        <Input
          id="password"
          name="password"
          type="password"
          label="Password"
          placeholder="Minimal 8 karakter"
          value={formData.password}
          onChange={handleChange}
          icon={Lock}
          error={errors.password}
          disabled={loading}
        />

        <Input
          id="password_confirmation"
          name="password_confirmation"
          type="password"
          label="Konfirmasi Password"
          placeholder="Ulangi password"
          value={formData.password_confirmation}
          onChange={handleChange}
          icon={Lock}
          error={errors.password_confirmation}
          disabled={loading}
        />

        <div className="pt-2">
          <Button
            type="submit"
            loading={loading}
            disabled={isLoading}
            icon={UserPlus}
            fullWidth
          >
            Daftar
          </Button>
        </div>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 bg-white text-sm text-gray-500">
              atau daftar dengan
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGoogleRegister}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-3 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {googleLoading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 text-gray-700"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span className="font-medium text-gray-700">
                Menghubungkan...
              </span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="font-medium text-gray-700 group-hover:text-gray-900">
                Google
              </span>
            </>
          )}
        </button>

        <p className="text-center text-sm text-gray-600 pt-4">
          Sudah punya akun?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
          >
            Masuk di sini
          </button>
        </p>
      </form>

      <ModalResponse
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        onConfirm={handleModalConfirm}
        type={modal.type}
        message={modal.message}
        errors={modal.errors}
      />
    </>
  );
};

export default RegisterForm;
