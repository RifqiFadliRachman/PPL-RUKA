import { apiUtils } from "../Common/Base";

export const getDestinations = async (params) => {
  try {
    const response = await apiUtils.get("/destinations", { params });
    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message: response.data.message || "Data destinasi berhasil diambil",
        data: response.data.data,
      };
    }
    throw new Error(response.data?.message || "Gagal mengambil data destinasi");
  } catch (error) {
    if (error.isValidationError) throw error;
    throw new Error(error.message || "Gagal mengambil data destinasi");
  }
};

export const getDestinationById = async (id) => {
  try {
    const response = await apiUtils.get(`/destinations/${id}`);
    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message: response.data.message || "Detail destinasi berhasil diambil",
        data: response.data.data.destination,
      };
    }
    throw new Error(
      response.data?.message || "Gagal mengambil detail destinasi"
    );
  } catch (error) {
    if (error.isValidationError) throw error;
    throw new Error(error.message || "Gagal mengambil detail destinasi");
  }
};

export const createDestination = async (destinationData) => {
  try {
    const response = await apiUtils.post("/destinations", destinationData);
    if (response.data?.success && response.data?.httpcode === 201) {
      return {
        success: true,
        message: response.data.message || "Destinasi berhasil dibuat",
        data: response.data.data,
      };
    }
    throw new Error(response.data?.message || "Gagal membuat destinasi");
  } catch (error) {
    if (error.isValidationError) throw error;
    throw new Error(error.message || "Gagal membuat destinasi");
  }
};

export const updateDestination = async (id, destinationData) => {
  try {
    const response = await apiUtils.put(`/destinations/${id}`, destinationData);
    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message: response.data.message || "Destinasi berhasil diperbarui",
        data: response.data.data,
      };
    }
    throw new Error(response.data?.message || "Gagal memperbarui destinasi");
  } catch (error) {
    if (error.isValidationError) throw error;
    throw new Error(error.message || "Gagal memperbarui destinasi");
  }
};

export const deleteDestination = async (id) => {
  try {
    const response = await apiUtils.delete(`/destinations/${id}`);
    if (
      response.data?.success &&
      (response.data?.httpcode === 200 || response.data?.httpcode === 204)
    ) {
      return {
        success: true,
        message: response.data.message || "Destinasi berhasil dihapus",
      };
    }
    throw new Error(response.data?.message || "Gagal menghapus destinasi");
  } catch (error) {
    if (error.isValidationError) throw error;
    throw new Error(error.message || "Gagal menghapus destinasi");
  }
};

export const uploadDestinationImage = async (destinationId, file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await apiUtils.post(
      `/destinations/${destinationId}/upload`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    if (response.data?.success && response.data?.httpcode === 201) {
      return {
        success: true,
        message: response.data.message || "Gambar berhasil diupload",
        data: response.data.data,
      };
    }

    throw new Error(response.data?.message || "Gagal mengupload gambar");
  } catch (error) {
    if (error.isValidationError) throw error;
    throw new Error(error.message || "Gagal mengupload gambar");
  }
};
