import React, { useState } from "react";
import { useNavigate } from "react-router";
import Input from "../../../Elements/Inputs/Input";
import Button from "../../../Elements/Buttons/Button";
import { Mail } from "lucide-react";
import ModalResponse from "../../Modal/ModalResponse";
import { useForgot } from "../../../../Hooks/Auth/useForgot";

const ForgotPasswordForm = () => {
  const navigate = useNavigate();
  const { sendResetLink, loading } = useForgot();
  const [formData, setFormData] = useState({ email: "" });
  const [errors, setErrors] = useState({});
  const [modal, setModal] = useState({
    isOpen: false,
    type: "success",
    message: "",
    errors: [],
  });

  const handleChange = (e) => {
    setFormData({ email: e.target.value });
    if (errors.email) setErrors({});
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email harus diisi";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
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
      const response = await sendResetLink(formData.email);

      setModal({
        isOpen: true,
        type: "success",
        message: response.message || "Kode OTP telah dikirim ke email Anda",
        errors: [],
      });

      setTimeout(() => {
        navigate("/auth/verify-token");
      }, 1500);
    } catch (error) {
      const errorMessage = error.isValidationError
        ? error.message
        : error.message || "Gagal mengirim kode OTP.";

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
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="Masukkan alamat email Anda"
          value={formData.email}
          onChange={handleChange}
          icon={Mail}
          error={errors.email}
          disabled={loading}
          required
        />

        <Button type="submit" fullWidth loading={loading} disabled={loading}>
          Kirim Kode OTP
        </Button>

        <div className="text-center">
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-sm text-primary hover:text-primary-hover font-medium"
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
            navigate("/auth/verify-token");
          }
        }}
        type={modal.type}
        message={modal.message}
        errors={modal.errors}
      />
    </>
  );
};

export default ForgotPasswordForm;
