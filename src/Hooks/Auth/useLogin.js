import React, { useState, useCallback } from "react";
import { login as loginService } from "../../Services/Auth/AuthService";
import {
  setAuthToken,
  setUserData,
  clearAllAuthData,
} from "../../Utils/sessionUtils";

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const response = await loginService(credentials);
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

  return { login, loading, error, clearError };
};
