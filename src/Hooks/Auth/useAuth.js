import React, { useState, useEffect, useCallback } from "react";
import {
  getAuthToken,
  getUserData,
  setUserData,
} from "../../Utils/sessionUtils";
import { getProfile } from "../../Services/Profile/ProfileService";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfile = useCallback(async () => {
    const token = getAuthToken();

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    const cachedUser = getUserData();
    if (cachedUser) {
      setUser(cachedUser);
      setLoading(false);
    }

    try {
      const response = await getProfile();
      setUser(response.user);
      setUserData(response.user);
      setError(null);
    } catch (err) {
      // Jika error 401, user akan di-handle oleh interceptor
      // Untuk error lain, set error state
      if (err.status !== 401) {
        setError(err.message);
      }
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const isAuthenticated = useCallback(() => {
    return !!getAuthToken() && !!user;
  }, [user]);

  const hasRole = useCallback(
    (roleName) => {
      return user?.role?.name === roleName;
    },
    [user]
  );

  const refetchProfile = useCallback(() => {
    fetchProfile();
  }, [fetchProfile]);

  return {
    user,
    loading,
    error,
    isAuthenticated: isAuthenticated(),
    hasRole,
    refetchProfile,
  };
};
