import { useState, useCallback } from "react";
import { uploadPhoto } from "../../Services/Profile/ProfileService";
import { setUserData } from "../../Utils/sessionUtils";

export const useUploadPhoto = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const upload = useCallback(async (file) => {
    setLoading(true);
    setError(null);

    try {
      const response = await uploadPhoto(file);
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
    upload,
    loading,
    error,
    clearError,
  };
};
