import { useState, useCallback } from "react";
import { getTourPackages } from "../../Services/TourPackage/TourPackageService";
import { getErrorMessageOnly } from "../../Utils/errorHandler";

export const useTourPackages = () => {
  const [packages, setPackages] = useState([]);
  const [meta, setMeta] = useState({
    current_page: 1,
    last_page: 1,
    total_items: 0,
    per_page: 10,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTourPackages = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getTourPackages(params);
      if (result.success) {
        setPackages(result.data.packages || []);
        setMeta(result.data.meta || {});
        return { success: true, data: result.data };
      }
      throw new Error(result.message || "Gagal mengambil data paket wisata");
    } catch (err) {
      const errorMessage = getErrorMessageOnly(err);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  return { packages, meta, loading, error, fetchTourPackages };
};
