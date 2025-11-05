import React, { useState } from "react";
import { useNavigate } from "react-router";
import BaseRegisterLayout from "../../Components/Layouts/BaseRegisterLayout";
import RegisterDriverForm from "../../Components/Fragments/Auth/Form/RegisterDriverForm";
import ModalConfirmation from "../../Components/Fragments/Modal/ModalConfirmation";
import ModalResponse from "../../Components/Fragments/Modal/ModalResponse";
import { registerDriver } from "../../Services/Auth/RegistDriver";

const RegisterDriverPage = () => {
  const navigate = useNavigate();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formDataCache, setFormDataCache] = useState(null);
  const [serverErrors, setServerErrors] = useState({});

  const fieldErrorMap = {
    name: "fullname",
    fullname: "fullname",
    email: "email",
    phone: "phone_number",
    phoneNumber: "phone_number",
    phone_number: "phone_number",
    address: "address",
    sim: "sim",
  vehicle_type: "vehicle_category",
  vehicle_category: "vehicle_category",
  vehicle_brand: "vehicle_model",
  vehicle_model: "vehicle_model",
    vehicle_registration_number: "vehicle_registration_number",
    plate_number: "vehicle_registration_number",
  seat: "number_of_seats",
  seat_count: "number_of_seats",
  number_of_seats: "number_of_seats",
    ktp: "ktp",
    ktp_file: "ktp",
    sim_file: "sim",
    stnk_file: "stnk",
    stnk: "stnk",
    password: "password",
    password_confirmation: "password_confirmation",
  };

  const handleSubmit = (formData) => {
    setServerErrors({});
    setFormDataCache(formData);
    setShowConfirmModal(true);
  };

  const handleCancel = () => {
    navigate("/");
  };

  const handleConfirmSubmit = async () => {
    if (!formDataCache) {
      setShowConfirmModal(false);
      return;
    }

    setLoading(true);
    try {
      const response = await registerDriver(formDataCache);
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
          error.message || "Terjadi kesalahan saat registrasi driver"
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
    <BaseRegisterLayout title="DAFTAR AKUN" subtitle="Bergabung Sebagai Driver">
      <RegisterDriverForm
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
        message="Pastikan semua data pendaftaran sudah benar sebelum melanjutkan proses registrasi"
        confirmText="Ya, Daftar"
        cancelText="Batal"
        loading={loading}
      />

      <ModalResponse
        isOpen={showResponseModal}
        onClose={() => {
          setShowResponseModal(false);
          if (isSuccess) navigate("/login"); // redirect ke login kalau sukses
        }}
        type={isSuccess ? "success" : "error"}
        message={responseMessage}
      />
    </BaseRegisterLayout>
  );
};

export default RegisterDriverPage;
