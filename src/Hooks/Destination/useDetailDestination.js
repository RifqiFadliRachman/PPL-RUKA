import { useState, useCallback } from "react";
import { getDestinationById } from "../../Services/Destination/DestinationService";
import { getErrorMessageOnly } from "../../Utils/errorHandler";

export const useDetailDestination = () => {
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDestinationDetail = useCallback(async (id) => {
    if (!id) {
      const err = "ID destinasi tidak valid";
      setError(err);
      return { success: false, error: err };
    }

    setLoading(true);
    setError(null);
    try {
      const result = await getDestinationById(id);
      if (result.success) {
        setDestination(result.data);
        return { success: true, data: result.data };
      } else {
        throw new Error(result.message || "Gagal mengambil detail destinasi");
      }
    } catch (err) {
      const errorMessage = getErrorMessageOnly(err);
      setError(errorMessage);
      setDestination(null);
      console.error("Error fetching destination detail:", err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    destination,
    loading,
    error,
    fetchDestinationDetail,
  };
};
