import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import Button from "../../../Elements/Buttons/Button";
import ModalResponse from "../../Modal/ModalResponse";
import { useOTP } from "../../../../Hooks/Auth/useOTP";
import { getResetEmail } from "../../../../Utils/sessionUtils";

const OTPForm = () => {
  const navigate = useNavigate();
  const { verifyOTP, loading } = useOTP();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [modal, setModal] = useState({
    isOpen: false,
    type: "success",
    message: "",
    errors: [],
  });

  const inputRefs = useRef([]);

  useEffect(() => {
    const email = getResetEmail();
    if (!email) {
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

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = pastedData.split("");
    while (newOtp.length < 6) newOtp.push("");
    setOtp(newOtp);

    const lastFilledIndex = Math.min(pastedData.length - 1, 5);
    inputRefs.current[lastFilledIndex]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = otp.join("");

    if (token.length !== 6) {
      setError("Kode OTP harus 6 digit");
      return;
    }

    try {
      const response = await verifyOTP(token);

      setModal({
        isOpen: true,
        type: "success",
        message: response.message || "Kode OTP berhasil diverifikasi",
        errors: [],
      });

      setTimeout(() => {
        navigate("/auth/reset-password");
      }, 1500);
    } catch (error) {
      const errorMessage = error.isValidationError
        ? error.message
        : error.message || "Kode OTP tidak valid.";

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

  const email = getResetEmail();

  return (
    <>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-600">
          Kode verifikasi telah dikirim ke
        </p>
        <p className="text-sm font-semibold text-primary mt-1">{email}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-primary mb-3 text-center">
            Masukkan Kode OTP
          </label>
          <div className="flex gap-2 justify-center">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                disabled={loading}
                className={`w-12 h-14 text-center text-xl font-bold border-2 rounded-lg transition-all
                  ${
                    error
                      ? "border-error"
                      : "border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed`}
                autoComplete="off"
              />
            ))}
          </div>
          {error && (
            <p className="mt-2 text-xs text-error text-center">{error}</p>
          )}
        </div>

        <Button type="submit" fullWidth loading={loading} disabled={loading}>
          Verifikasi Kode
        </Button>

        <div className="text-center space-y-2">
          <p className="text-sm text-gray-600">
            Tidak menerima kode?{" "}
            <button
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="text-primary hover:text-primary-hover font-medium"
            >
              Kirim Ulang
            </button>
          </p>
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
            navigate("/auth/reset-password");
          }
        }}
        type={modal.type}
        message={modal.message}
        errors={modal.errors}
      />
    </>
  );
};

export default OTPForm;
