import React from "react";
import LoginForm from "../../Components/Fragments/Auth/Form/LoginForm";
import AuthLayout from "../../Components/Layouts/AuthLayout";

const Login = () => {
  return (
    <AuthLayout title="Masuk Akun" subtitle="Senang Melihatmu Kembali!">
      <LoginForm />
    </AuthLayout>
  );
};

export default Login;
