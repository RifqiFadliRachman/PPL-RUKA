import { useState, useCallback } from "react";
import { getDestinations } from "../../Services/Destination/DestinationService";
import { getErrorMessageOnly } from "../../Utils/errorHandler";

/**
 * Custom hook untuk mengambil daftar destinasi
 */
export const useDestination = () => {
  const [destinations, setDestinations] = useState([]);
  const [meta, setMeta] = useState({
    current_page: 1,
    last_page: 1,
    total_items: 0,
    per_page: 10,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDestinations = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getDestinations(params);

      if (result.success) {
        const data = result.data;
        setDestinations(data.destinations || []);
        setMeta(
          data.meta || {
            current_page: 1,
            last_page: 1,
            total_items: 0,
            per_page: 10,
          }
        );
        return { success: true, data: data };
      } else {
        throw new Error(result.message || "Gagal mengambil data destinasi");
      }
    } catch (err) {
      const errorMessage = getErrorMessageOnly(err);
      setError(errorMessage);
      console.error("Error fetching destinations:", err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    destinations,
    meta,
    loading,
    error,
    fetchDestinations,
  };
};
