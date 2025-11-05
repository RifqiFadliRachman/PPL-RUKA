import React from "react";
import ResetPasswordForm from "../../Components/Fragments/Auth/Form/ResetPasswordForm";
import AuthLayout from "../../Components/Layouts/AuthLayout";

const ResetPassword = () => {
  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Masukkan password baru untuk akun Anda"
    >
      <ResetPasswordForm />
    </AuthLayout>
  );
};

export default ResetPassword;
