import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { setAuthToken, setUserData } from "../../Utils/sessionUtils";
import { getProfile } from "../../Services/Profile/ProfileService";
import { PageLoader } from "../../Components/Elements/Common/Loading";
import ModalResponse from "../../Components/Fragments/Modal/ModalResponse";

const GoogleCallbackPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [modal, setModal] = useState({
    isOpen: false,
    type: "success",
    message: "",
  });
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    const processGoogleCallback = async () => {
      try {
        const token = searchParams.get("token");
        const error = searchParams.get("error");

        if (error) {
          throw new Error(
            "Google authentication cancelled or failed. Please try again."
          );
        }

        if (!token) {
          throw new Error("No authentication token received from Google");
        }

        setAuthToken(token);

        const profileResponse = await getProfile();
        setUserData(profileResponse.user);

        setModal({
          isOpen: true,
          type: "success",
          message:
            "Login dengan Google berhasil! Mengarahkan ke halaman utama...",
        });

        setTimeout(() => {
          setIsProcessing(false);
          navigate("/", { replace: true });
        }, 1500);
      } catch (error) {
        setModal({
          isOpen: true,
          type: "error",
          message:
            error.message || "Google authentication failed. Please try again.",
        });

        setTimeout(() => {
          setIsProcessing(false);
          navigate("/login", { replace: true });
        }, 3000);
      }
    };

    processGoogleCallback();
  }, [navigate, searchParams]);

  if (isProcessing) {
    return <PageLoader message="Memproses login dengan Google..." />;
  }

  return (
    <ModalResponse
      isOpen={modal.isOpen}
      onClose={() => {
        setModal({ ...modal, isOpen: false });
        if (modal.type === "success") {
          navigate("/", { replace: true });
        } else {
          navigate("/login", { replace: true });
        }
      }}
      onConfirm={() => {
        if (modal.type === "success") {
          navigate("/", { replace: true });
        } else {
          navigate("/login", { replace: true });
        }
      }}
      type={modal.type}
      message={modal.message}
      errors={[]}
    />
  );
};

export default GoogleCallbackPage;
