import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Input from "../../../Elements/Inputs/Input";
import Button from "../../../Elements/Buttons/Button";
import { Lock } from "lucide-react";
import ModalResponse from "../../Modal/ModalResponse";
import { useResetPassword } from "../../../../Hooks/Auth/useResetPassword";
import { getResetEmail, getResetToken } from "../../../../Utils/sessionUtils";

const ResetPasswordForm = () => {
  const navigate = useNavigate();
  const { reset, loading } = useResetPassword();

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [modal, setModal] = useState({
    isOpen: false,
    type: "success",
    message: "",
    errors: [],
  });

  useEffect(() => {
    const email = getResetEmail();
    const token = getResetToken();

    if (!email || !token) {
      setModal({
        isOpen: true,
        type: "error",
        message: "Session tidak valid. Silakan ulangi dari awal.",
        errors: [],
      });
      setTimeout(() => {
        navigate("/forgot-password");
      }, 2000);
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.password) {
      newErrors.password = "Password harus diisi";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password minimal 8 karakter";
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Konfirmasi password harus diisi";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Konfirmasi password tidak sama";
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
      const response = await reset(formData.password, formData.confirmPassword);

      setModal({
        isOpen: true,
        type: "success",
        message: response.message || "Password berhasil direset!",
        errors: [],
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      const errorMessage = error.isValidationError
        ? error.message
        : error.message || "Gagal reset password. Silakan coba lagi.";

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
          id="password"
          name="password"
          type="password"
          label="Password Baru"
          placeholder="Masukkan password baru (min. 8 karakter)"
          icon={Lock}
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          disabled={loading}
          required
        />

        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          label="Konfirmasi Password"
          placeholder="Masukkan ulang password baru"
          icon={Lock}
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          disabled={loading}
          required
        />

        <Button type="submit" loading={loading} disabled={loading} fullWidth>
          Reset Password
        </Button>

        <div className="text-center">
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-sm text-gray-500 hover:text-gray-700 font-medium"
          >
            Kembali ke halaman login
          </button>
        </div>
      </form>

      <ModalResponse
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        onConfirm={() => {
          setModal({ ...modal, isOpen: false });
          if (modal.type === "success") {
            navigate("/login");
          }
        }}
        type={modal.type}
        message={modal.message}
        errors={modal.errors}
      />
    </>
  );
};

export default ResetPasswordForm;
