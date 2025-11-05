import { useState } from "react";
import { createDestination } from "../../Services/Destination/DestinationService";
import { getErrorMessageOnly } from "../../Utils/errorHandler";

/**
 * Custom hook untuk membuat destinasi baru
 */
export const useCreateDestination = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addDestination = async (destinationData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await createDestination(destinationData);

      if (result.success) {
        return {
          success: true,
          data: result.data,
          message: result.message || "Destinasi berhasil dibuat",
        };
      } else {
        throw new Error(result.message || "Gagal membuat destinasi");
      }
    } catch (err) {
      const errorMessage = getErrorMessageOnly(err);
      setError(errorMessage);
      console.error("Error creating destination:", err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  return {
    addDestination,
    loading,
    error,
  };
};
