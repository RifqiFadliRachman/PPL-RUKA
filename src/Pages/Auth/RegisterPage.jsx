import React from "react";
import RegisterForm from "../../Components/Fragments/Auth/Form/RegisterForm";
import AuthLayout from "../../Components/Layouts/AuthLayout";

const Register = () => {
  return (
    <AuthLayout
      title="Daftar Akun"
      subtitle="Selamat datang! Silakan buat akun Anda."
    >
      <RegisterForm />
    </AuthLayout>
  );
};

export default Register;
