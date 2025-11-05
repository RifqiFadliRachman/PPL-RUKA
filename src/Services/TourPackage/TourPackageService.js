import { apiUtils } from "../Common/Base";

export const getTourPackages = async (params) => {
  try {
    const response = await apiUtils.get("/tour-packages", { params });
    if (response.data?.success) {
      return {
        success: true,
        message: response.data.message || "Data paket wisata berhasil diambil",
        data: response.data.data,
      };
    }
    throw new Error(
      response.data?.message || "Gagal mengambil data paket wisata"
    );
  } catch (error) {
    throw new Error(error.message || "Gagal mengambil data paket wisata");
  }
};

export const getTourPackageById = async (id) => {
  try {
    const response = await apiUtils.get(`/tour-packages/${id}`);
    if (response.data?.success) {
      return {
        success: true,
        message:
          response.data.message || "Detail paket wisata berhasil diambil",
        data: response.data.data,
      };
    }
    throw new Error(
      response.data?.message || "Gagal mengambil detail paket wisata"
    );
  } catch (error) {
    throw new Error(error.message || "Gagal mengambil detail paket wisata");
  }
};

export const generateTourPackages = async () => {
  try {
    const response = await apiUtils.post("/tour-packages/generate");
    if (response.data?.success) {
      return {
        success: true,
        message: response.data.message || "Paket wisata berhasil digenerate",
        data: response.data.data,
      };
    }
    throw new Error(response.data?.message || "Gagal generate paket wisata");
  } catch (error) {
    throw new Error(error.message || "Gagal generate paket wisata");
  }
};

export const toggleTourPackageStatus = async (id) => {
  try {
    const response = await apiUtils.patch(`/tour-packages/${id}/toggle-status`);
    if (response.data?.success) {
      return {
        success: true,
        message: response.data.message || "Status berhasil diubah",
        data: response.data.data,
      };
    }
    throw new Error(response.data?.message || "Gagal mengubah status");
  } catch (error) {
    throw new Error(error.message || "Gagal mengubah status");
  }
};
