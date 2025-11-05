import React from "react";
import OTPForm from "../../Components/Fragments/Auth/Form/OTPForm";
import AuthLayout from "../../Components/Layouts/AuthLayout";

const OTPPage = () => {
  return (
    <AuthLayout
      title="Verifikasi Kode OTP"
      subtitle="Masukkan 6 digit kode yang dikirim ke email Anda"
    >
      <OTPForm />
    </AuthLayout>
  );
};

export default OTPPage;
