import React, { useState, useCallback } from "react";
import { getGoogleAuthUrl } from "../../Services/Auth/GoogleAuthService";

export const useGoogleAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const initiateGoogleLogin = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getGoogleAuthUrl();

      if (response.url) {
        window.location.href = response.url;
      } else {
        throw new Error("URL redirect Google tidak ditemukan");
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    initiateGoogleLogin,
    loading,
    error,
  };
};
