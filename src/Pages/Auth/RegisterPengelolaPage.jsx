import React, { useState } from "react";
import { useNavigate } from "react-router";
import BaseRegisterLayout from "../../Components/Layouts/BaseRegisterLayout";
import RegisterPengelolaForm from "../../Components/Fragments/Auth/Form/RegisterPengelolaForm";
import ModalConfirmation from "../../Components/Fragments/Modal/ModalConfirmation";
import ModalResponse from "../../Components/Fragments/Modal/ModalResponse";
import { registerPengelola } from "../../Services/Auth/RegistPengelola";

const RegisterPengelolaPage = () => {
  const navigate = useNavigate();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [formDataCache, setFormDataCache] = useState(null);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverErrors, setServerErrors] = useState({});

  const fieldErrorMap = {
    fullname: "fullname",
    name: "fullname",
    email: "email",
    password: "password",
    password_confirmation: "password_confirmation",
    confirm_password: "password_confirmation",
    phone: "phone_number",
    phone_number: "phone_number",
    phoneNumber: "phone_number",
    company_name: "company_name",
    business_name: "company_name",
    office_address: "office_address",
    address: "office_address",
    business_license_number: "business_license_number",
    business_license: "business_license_number",
    ktp: "ktp",
    ktp_file: "ktp",
  };

  const handleSubmit = (formData) => {
    setServerErrors({});
    setFormDataCache(formData);
    setShowConfirmModal(true);
  };

  const handleCancel = () => {
    navigate("/"); // kembali ke modal pemilihan
  };

  const handleConfirmSubmit = async () => {
    if (!formDataCache) {
      setShowConfirmModal(false);
      return;
    }

    setLoading(true);
    try {
      const response = await registerPengelola(formDataCache);
      setResponseMessage(response.message);
      setIsSuccess(true);
      setShowResponseModal(true);
      setFormDataCache(null);
      setServerErrors({});
    } catch (error) {
      if (error.isValidationError) {
        const fieldErrors = error.validationErrors || {};
        const normalizedFieldErrors = Object.entries(fieldErrors).reduce(
          (acc, [key, value]) => {
            const baseKey = typeof key === "string" ? key : "";
            const sanitizedKey = baseKey.includes(".")
              ? baseKey.replace(/\./g, "_")
              : baseKey;
            const normalizedKeyCandidate =
              fieldErrorMap[baseKey] ||
              fieldErrorMap[sanitizedKey] ||
              sanitizedKey ||
              baseKey;
            const finalKey = normalizedKeyCandidate || "form";
            acc[finalKey] = value;
            return acc;
          },
          {}
        );

        setServerErrors(normalizedFieldErrors);
        const firstError =
          error.allErrors?.[0] ||
          Object.values(normalizedFieldErrors)[0] ||
          Object.values(fieldErrors)[0];
        setResponseMessage(
          firstError || error.message || "Periksa kembali data yang diisi"
        );
      } else {
        setServerErrors({});
        setResponseMessage(
          error.message || "Terjadi kesalahan saat registrasi pengelola"
        );
      }
      setIsSuccess(false);
      setShowResponseModal(true);
    } finally {
      setLoading(false);
      setShowConfirmModal(false);
    }
  };

  const handleClearServerError = (field) => {
    if (!field) {
      setServerErrors({});
      return;
    }

    setServerErrors((prev) => {
      if (!prev[field]) return prev;
      const updated = { ...prev };
      delete updated[field];
      return updated;
    });
  };

  return (
    <BaseRegisterLayout
      title="DAFTAR AKUN"
      subtitle="Bergabung Sebagai Pengelola Wisata"
    >
      <RegisterPengelolaForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        serverErrors={serverErrors}
        onClearServerError={handleClearServerError}
      />

      <ModalConfirmation
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirmSubmit}
        type="default"
        title="Yakin Untuk Mendaftar?"
        message="Pastikan semua data pendaftaran sudah benar sebelum melanjutkan proses registrasi."
        confirmText="Ya, Daftar"
        cancelText="Batal"
        loading={loading}
      />

      <ModalResponse
        isOpen={showResponseModal}
        onClose={() => {
          setShowResponseModal(false);
          if (isSuccess) navigate("/login");
        }}
        type={isSuccess ? "success" : "error"}
        message={responseMessage}
      />
    </BaseRegisterLayout>
  );
};

export default RegisterPengelolaPage;
