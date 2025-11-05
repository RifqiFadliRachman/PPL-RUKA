import { apiUtils } from "../Common/Base";

export const register = async (userData) => {
  try {
    const response = await apiUtils.post("/auth/register", {
      fullname: userData.fullname,
      email: userData.email,
      password: userData.password,
      password_confirmation: userData.password_confirmation,
      phone_number: userData.phone_number,
      address: userData.address,
    });

    if (response.data?.success && response.data?.httpcode === 201) {
      return {
        success: true,
        message: response.data.message || "Registrasi berhasil",
        user: response.data.data.user,
        token: response.data.data.token,
      };
    }

    throw new Error(response.data?.message || "Registrasi gagal");
  } catch (error) {
    if (error.isValidationError) {
      throw error;
    }
    throw new Error(error.message || "Registrasi gagal");
  }
};

export const login = async (credentials) => {
  try {
    const response = await apiUtils.post("/auth/login", credentials);

    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message: response.data.message || "Login berhasil",
        user: response.data.data.user,
        token: response.data.data.token,
      };
    }

    throw new Error(response.data?.message || "Login gagal");
  } catch (error) {
    if (error.isValidationError) {
      throw error;
    }
    throw new Error(error.message || "Login gagal");
  }
};

export const logout = async () => {
  try {
    const response = await apiUtils.post("/auth/logout");
    return {
      success: true,
      message: response.data?.message || "Logout berhasil",
    };
  } catch {
    return { success: true, message: "Logout berhasil" };
  }
};

export const forgotPassword = async (email) => {
  try {
    const response = await apiUtils.post("/auth/forget-password", { email });

    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message:
          response.data.message || "Kode OTP telah dikirim ke email Anda",
        email: email,
      };
    }

    throw new Error(response.data?.message || "Gagal mengirim kode OTP");
  } catch (error) {
    if (error.isValidationError) {
      throw error;
    }
    throw new Error(error.message || "Gagal mengirim kode OTP");
  }
};

export const verifyToken = async (email, token) => {
  try {
    const response = await apiUtils.post("/auth/verify-token", {
      email,
      token,
    });

    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message: response.data.message || "Token berhasil diverifikasi",
      };
    }

    throw new Error(response.data?.message || "Token tidak valid");
  } catch (error) {
    if (error.isValidationError) {
      throw error;
    }
    throw new Error(error.message || "Gagal memverifikasi token");
  }
};

export const resetPassword = async (
  email,
  token,
  password,
  passwordConfirmation
) => {
  try {
    const response = await apiUtils.post("/auth/reset-password/confirm", {
      email,
      token,
      password,
      password_confirmation: passwordConfirmation,
    });

    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message: response.data.message || "Password berhasil direset",
      };
    }

    throw new Error(response.data?.message || "Gagal reset password");
  } catch (error) {
    if (error.isValidationError) {
      throw error;
    }
    throw new Error(error.message || "Gagal reset password");
  }
};
