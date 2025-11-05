import React, { useState, useCallback } from "react";
import { verifyToken } from "../../Services/Auth/AuthService";
import { getResetEmail, setResetToken } from "../../Utils/sessionUtils";

export const useOTP = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const verifyOTP = useCallback(async (token) => {
    setLoading(true);
    setError(null);
    try {
      const email = getResetEmail();
      if (!email) {
        throw new Error("Email tidak ditemukan. Silakan ulangi dari awal.");
      }

      const response = await verifyToken(email, token);
      setResetToken(token);
      return response;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return { verifyOTP, loading, error, clearError };
};
