import { useState, useCallback } from "react";
import { changePassword } from "../../Services/Profile/ProfileService";

export const useChangePassword = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const change = useCallback(async (passwordData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await changePassword(passwordData);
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

  return {
    change,
    loading,
    error,
    clearError,
  };
};
