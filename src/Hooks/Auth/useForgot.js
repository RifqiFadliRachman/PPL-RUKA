import React, { useState, useCallback } from "react";
import { forgotPassword } from "../../Services/Auth/AuthService";
import { setResetEmail } from "../../Utils/sessionUtils";

export const useForgot = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendResetLink = useCallback(async (email) => {
    setLoading(true);
    setError(null);
    try {
      const response = await forgotPassword(email);
      setResetEmail(email);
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

  return { sendResetLink, loading, error, clearError };
};
