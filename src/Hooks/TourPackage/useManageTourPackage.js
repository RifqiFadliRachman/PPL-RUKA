import { useState } from "react";
import {
  generateTourPackages,
  toggleTourPackageStatus,
} from "../../Services/TourPackage/TourPackageService";
import { getErrorMessageOnly } from "../../Utils/errorHandler";
export const useManageTourPackage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const generatePackages = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateTourPackages();
      if (result.success) {
        return { success: true, message: result.message };
      }
      throw new Error(result.message);
    } catch (err) {
      const errorMessage = getErrorMessageOnly(err);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };
  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const result = await toggleTourPackageStatus(id);
      if (result.success) {
        return { success: true, message: result.message };
      }
      throw new Error(result.message);
    } catch (err) {
      const errorMessage = getErrorMessageOnly(err);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };
  return {
    generatePackages,
    toggleStatus,
    loading,
    error,
  };
};
