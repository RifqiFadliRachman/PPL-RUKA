import { apiUtils } from "../Common/Base";

/**
 * Ambil semua user dari endpoint admin/users
 * @param {Object} params - Optional query params (limit, q, role, status)
 * @returns {Promise<Object>} data user
 */
export const getAllUsers = async (params = {}) => {
  try {
    const response = await apiUtils.get("/admin/users", { params });

    if (response.data?.success && response.data?.httpcode === 200) {
      const payload = response.data?.data ?? {};

      const users = Array.isArray(payload?.users)
        ? payload.users
        : Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.data)
        ? payload.data
        : [];

      const pagination =
        payload?.pagination ||
        payload?.meta ||
        response.data?.pagination ||
        null;

      const stats = payload?.stats || payload?.statistics || null;

      return {
        success: true,
        data: {
          users,
          pagination,
          raw: payload,
          stats,
        },
        message: response.data.message || "Berhasil mengambil data pengguna",
      };
    }

    throw new Error(response.data?.message || "Gagal mengambil data pengguna");
  } catch (error) {
    console.error("Error getAllUsers:", error);
    throw new Error(
      error.message || "Terjadi kesalahan saat mengambil data pengguna"
    );
  }
};

export const createUser = async (payload) => {
  try {
    const response = await apiUtils.post("admin/users", payload, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    // cek apakah response sesuai
    if (response.data?.success) {
      return {
        success: true,
        message: response.data.message || "User berhasil dibuat",
        data: response.data.data,
      };
    }

    throw new Error(response.data?.message || "Gagal membuat user");
  } catch (error) {
    console.error("❌ Error create user:", error);
    throw new Error(
      error.response?.data?.message ||
        error.message ||
        "Terjadi kesalahan saat membuat user"
    );
  }
};

export const updateUser = async (id, payload) => {
  try {
    const response = await apiUtils.put(`admin/users/${id}`, payload, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.data?.success) {
      return {
        success: true,
        message: response.data.message || "User berhasil diperbarui",
        data: response.data.data,
      };
    }

    throw new Error(response.data?.message || "Gagal memperbarui user");
  } catch (error) {
    console.error("❌ Error update user:", error);
    throw new Error(
      error.response?.data?.message ||
        error.message ||
        "Terjadi kesalahan saat update user"
    );
  }
};

export const deleteUser = async (id) => {
  try {
    const response = await apiUtils.delete(`/admin/users/${id}`);
    return response.data;
  } catch (error) {
    console.error("❌ Gagal menghapus user:", error);
    throw new Error(
      error.response?.data?.message || "Terjadi kesalahan saat menghapus user"
    );
  }
};

export const getUserDetail = async (id) => {
  try {
    const response = await apiUtils.get(`/admin/users/${id}`);

    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message: response.data.message,
        data: response.data.data,
      };
    }

    throw new Error(response.data?.message || "Gagal mengambil detail user");
  } catch (error) {
    console.error("Gagal mengambil detail user:", error);
    throw new Error(error.message || "Gagal mengambil detail user");
  }
};
export const approveDriver = async (userId) => {
  try {
    const response = await apiUtils.post(
      `/verification/drivers/${userId}/approve`
    );
    return response.data;
  } catch (error) {
    console.error("Gagal approve driver:", error);
    throw error.response?.data || error;
  }
};

export const rejectDriver = async (userId, reason) => {
  try {
    const response = await apiUtils.post(
      `/verification/drivers/${userId}/reject`,
      { reason }
    );
    return response.data;
  } catch (error) {
    console.error("Gagal menolak verifikasi driver:", error);
    throw error.response?.data || error;
  }
};

export const approveTourManager = async (userId) => {
  try {
    const response = await apiUtils.post(
      `/verification/tour-managers/${userId}/approve`
    );
    return response.data;
  } catch (error) {
    console.error("❌ Gagal verifikasi pengelola wisata:", error);
    throw error;
  }
};

export const rejectTourManager = async (userId, reason) => {
  try {
    const response = await apiUtils.post(
      `/verification/tour-managers/${userId}/reject`,
      { reason }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Gagal menolak verifikasi pengelola wisata:", error);
    throw error;
  }
};
