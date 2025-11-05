import React, { useEffect } from "react";
import { useNavigate } from "react-router";
import { useLogout } from "../../Hooks/Auth/useLogout";
import { PageLoader } from "../../Components/Elements/Common/Loading";

const LogoutPage = () => {
  const navigate = useNavigate();
  const { logout } = useLogout();

  useEffect(() => {
    const performLogout = async () => {
      await logout();
      navigate("/login", { replace: true });
    };

    performLogout();
  }, [logout, navigate]);

  return <PageLoader message="Sedang keluar..." />;
};

export default LogoutPage;
