import React, { useState, useCallback } from "react";
import { logout as logoutService } from "../../Services/Auth/AuthService";
import { clearAllAuthData } from "../../Utils/sessionUtils";

export const useLogout = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const logout = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await logoutService();
      clearAllAuthData();
      return { success: true };
    } catch (err) {
      setError(err);
      clearAllAuthData();
      return { success: true };
    } finally {
      setLoading(false);
    }
  }, []);

  return { logout, loading, error };
};
