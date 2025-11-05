import { apiUtils } from "../Common/Base";

export const getProfile = async () => {
  try {
    const response = await apiUtils.get("/profile");

    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message: response.data.message || "Berhasil mendapatkan profile",
        user: response.data.data,
      };
    }

    throw new Error(response.data?.message || "Gagal mendapatkan profile");
  } catch (error) {
    throw new Error(error.message || "Gagal mendapatkan profile");
  }
};

export const updateProfile = async (userData) => {
  try {
    const response = await apiUtils.put("/profile", {
      fullname: userData.fullname,
      email: userData.email,
      phone_number: userData.phone_number,
      address: userData.address,
      birthdate: userData.birthdate || null,
      gender: userData.gender || null,
    });

    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message: response.data.message || "Berhasil update profile",
        user: response.data.data,
      };
    }

    throw new Error(response.data?.message || "Gagal update profile");
  } catch (error) {
    if (error.isValidationError) {
      throw error;
    }
    throw new Error(error.message || "Gagal update profile");
  }
};

export const uploadPhoto = async (file) => {
  try {
    const formData = new FormData();
    formData.append("photo_profile", file);

    const response = await apiUtils.post("/profile/upload-photo", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message: response.data.message || "Foto profil berhasil diupload",
        user: response.data.data,
      };
    }

    throw new Error(response.data?.message || "Gagal upload foto profil");
  } catch (error) {
    if (error.isValidationError) {
      throw error;
    }
    throw new Error(error.message || "Gagal upload foto profil");
  }
};

export const changePassword = async (passwordData) => {
  try {
    const response = await apiUtils.post("/profile/change-password", {
      current_password: passwordData.currentPassword,
      new_password: passwordData.newPassword,
      new_password_confirmation: passwordData.newPasswordConfirmation,
    });

    if (response.data?.success && response.data?.httpcode === 200) {
      return {
        success: true,
        message: response.data.message || "Password berhasil diubah",
      };
    }

    throw new Error(response.data?.message || "Gagal mengubah password");
  } catch (error) {
    if (error.isValidationError) {
      throw error;
    }
    throw new Error(error.message || "Gagal mengubah password");
  }
};
