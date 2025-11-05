import React, { useState, useCallback } from "react";
import { resetPassword } from "../../Services/Auth/AuthService";
import {
  getResetEmail,
  getResetToken,
  clearResetData,
} from "../../Utils/sessionUtils";

export const useResetPassword = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const reset = useCallback(async (password, passwordConfirmation) => {
    setLoading(true);
    setError(null);
    try {
      const email = getResetEmail();
      const token = getResetToken();

      if (!email || !token) {
        throw new Error("Session tidak valid. Silakan ulangi dari awal.");
      }

      const response = await resetPassword(
        email,
        token,
        password,
        passwordConfirmation
      );
      clearResetData();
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

  return { reset, loading, error, clearError };
};
