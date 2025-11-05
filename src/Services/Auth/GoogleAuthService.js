import { apiUtils } from "../Common/Base";

export const getGoogleAuthUrl = async () => {
  try {
    const response = await apiUtils.post("/auth/google/redirect");

    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        url: response.data.data.url,
      };
    }

    throw new Error(response.data?.message || "Gagal mendapatkan URL Google");
  } catch (error) {
    throw new Error(error.message || "Gagal mendapatkan URL Google");
  }
};
