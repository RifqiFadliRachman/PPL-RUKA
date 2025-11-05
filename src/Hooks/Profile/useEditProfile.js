import { useState, useCallback } from "react";
import { updateProfile } from "../../Services/Profile/ProfileService";
import { setUserData } from "../../Utils/sessionUtils";

export const useEditProfile = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const editProfile = useCallback(async (userData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await updateProfile(userData);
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

  return {
    editProfile,
    loading,
    error,
    clearError,
  };
};
