import { useState, useCallback } from "react";
import { getTourPackageById } from "../../Services/TourPackage/TourPackageService";
import { getErrorMessageOnly } from "../../Utils/errorHandler";

export const useDetailTourPackage = () => {
  const [tourPackage, setTourPackage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTourPackageDetail = useCallback(async (id) => {
    if (!id) {
      setError("ID paket wisata tidak valid");
      return { success: false, error: "ID paket wisata tidak valid" };
    }

    setLoading(true);
    setError(null);
    try {
      const result = await getTourPackageById(id);
      if (result.success && result.data.package) {
        setTourPackage(result.data.package);
        return { success: true, data: result.data.package };
      }
      throw new Error(result.message || "Gagal mengambil detail paket wisata");
    } catch (err) {
      const errorMessage = getErrorMessageOnly(err);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  return { tourPackage, loading, error, fetchTourPackageDetail };
};
