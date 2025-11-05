import { useState } from "react";
import { deleteDestination } from "../../Services/Destination/DestinationService";
import { getErrorMessageOnly } from "../../Utils/errorHandler";

/**
 * Custom hook untuk menghapus destinasi
 */
export const useDeleteDestination = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const removeDestination = async (id) => {
    if (!id) {
      setError("ID destinasi tidak valid");
      return { success: false, error: "ID destinasi tidak valid" };
    }

    setLoading(true);
    setError(null);
    try {
      const result = await deleteDestination(id);

      if (result.success) {
        return {
          success: true,
          message: result.message || "Destinasi berhasil dihapus",
        };
      } else {
        throw new Error(result.message || "Gagal menghapus destinasi");
      }
    } catch (err) {
      const errorMessage = getErrorMessageOnly(err);
      setError(errorMessage);
      console.error("Error deleting destination:", err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  return {
    removeDestination,
    loading,
    error,
  };
};
