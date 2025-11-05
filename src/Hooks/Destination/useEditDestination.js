import { useState } from "react";
import { updateDestination } from "../../Services/Destination/DestinationService";
import { getErrorMessageOnly } from "../../Utils/errorHandler";

/**
 * Custom hook untuk mengedit destinasi
 */
export const useEditDestination = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const editDestination = async (id, destinationData) => {
    if (!id) {
      setError("ID destinasi tidak valid");
      return { success: false, error: "ID destinasi tidak valid" };
    }

    setLoading(true);
    setError(null);
    try {
      const result = await updateDestination(id, destinationData);

      if (result.success) {
        return {
          success: true,
          data: result.data,
          message: result.message || "Destinasi berhasil diperbarui",
        };
      } else {
        throw new Error(result.message || "Gagal memperbarui destinasi");
      }
    } catch (err) {
      const errorMessage = getErrorMessageOnly(err);
      setError(errorMessage);
      console.error("Error editing destination:", err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  return {
    editDestination,
    loading,
    error,
  };
};
