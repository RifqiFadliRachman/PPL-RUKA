import { apiUtils } from "../Common/Base";

const REGISTER_PENGELOLA_ENDPOINT = "register-tour-manager";

export const registerPengelola = async (formData) => {
  try {
    const response = await apiUtils.post(
      REGISTER_PENGELOLA_ENDPOINT,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    const httpCode = response.data?.httpcode ?? response.status;

    if (response.data?.success && (httpCode === 200 || httpCode === 201)) {
      return {
        success: true,
        message: response.data.message || "Registrasi pengelola berhasil",
        data: response.data.data,
      };
    }

    throw new Error(response.data?.message || "Registrasi pengelola gagal");
  } catch (error) {
    if (error.isValidationError) {
      throw error;
    }

    const fallbackMessage =
      error?.response?.data?.message ||
      error?.message ||
      "Terjadi kesalahan saat registrasi pengelola";

    if (error && typeof error === "object") {
      throw {
        ...error,
        message: fallbackMessage,
      };
    }

    throw new Error(fallbackMessage);
  }
};
