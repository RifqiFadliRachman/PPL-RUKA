export const parseValidationErrors = (errorData) => {
  const validationErrors = {};
  const allErrors = [];

  if (errorData?.data && typeof errorData.data === "object") {
    Object.entries(errorData.data).forEach(([field, messages]) => {
      if (Array.isArray(messages)) {
        validationErrors[field] = messages[0];
        allErrors.push(...messages);
      } else if (typeof messages === "string") {
        validationErrors[field] = messages;
        allErrors.push(messages);
      }
    });
  }

  return { validationErrors, allErrors };
};

export const getErrorMessage = (error) => {
  if (error.isValidationError) {
    return error.message || "Terdapat kesalahan validasi";
  }

  if (error.type === "network") {
    return "Tidak dapat terhubung ke server. Periksa koneksi internet Anda.";
  }

  return error.message || "Terjadi kesalahan. Silakan coba lagi.";
};

export const errorHandler = (error) => {
  if (error.response) {
    console.error("API Error Response:", error.response);

    if (error.response.status === 422) {
      const { allErrors } = parseValidationErrors(error.response.data);
      if (allErrors.length > 0) {
        const formattedMessage = allErrors.join("\n- ");
        alert(`Validasi Gagal:\n- ${formattedMessage}`);
      } else {
        alert("Validasi gagal. Mohon periksa kembali data yang Anda masukkan.");
      }
      return;
    }

    if (error.response.data && error.response.data.message) {
      alert(`Terjadi Kesalahan: ${error.response.data.message}`);
      return;
    }

    alert(`Error: Terjadi masalah dengan status ${error.response.status}`);
  } else if (error.request) {
    console.error("API No Response:", error.request);
    alert(getErrorMessage({ type: "network" }));
  } else {
    console.error("Request Setup Error:", error.message);
    alert(getErrorMessage(error));
  }
};

// Function untuk mendapatkan error message tanpa alert (untuk digunakan di hooks/modal)
export const getErrorMessageOnly = (error) => {
  if (error.response) {
    console.error("API Error Response:", error.response);

    if (error.response.status === 422) {
      const { allErrors } = parseValidationErrors(error.response.data);
      if (allErrors.length > 0) {
        return allErrors.join(", ");
      }
      return "Validasi gagal. Mohon periksa kembali data yang Anda masukkan.";
    }

    if (error.response.data && error.response.data.message) {
      return error.response.data.message;
    }

    return `Terjadi masalah dengan status ${error.response.status}`;
  } else if (error.request) {
    console.error("API No Response:", error.request);
    return "Tidak dapat terhubung ke server. Periksa koneksi internet Anda.";
  } else {
    console.error("Request Setup Error:", error.message);
    return error.message || "Terjadi kesalahan. Silakan coba lagi.";
  }
};

// Alias untuk backward compatibility
export const handleError = errorHandler;
