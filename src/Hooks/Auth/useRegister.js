import React, { useState, useCallback } from "react";
import { register as registerService } from "../../Services/Auth/AuthService";
import { setAuthToken, setUserData } from "../../Utils/sessionUtils";

export const useRegister = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const register = useCallback(async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await registerService(userData);
      setAuthToken(response.token);
      setUserData(response.user);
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

  return { register, loading, error, clearError };
};
