import React from "react";
import ForgotPasswordForm from "../../Components/Fragments/Auth/Form/ForgotPasswordForm";
import AuthLayout from "../../Components/Layouts/AuthLayout";

const ForgotPassword = () => {
  return (
    <AuthLayout
      title="Lupa Password"
      subtitle="Masukkan email Anda untuk menerima kode verifikasi"
    >
      <ForgotPasswordForm />
    </AuthLayout>
  );
};

export default ForgotPassword;
