const BASE_URL = "https://dev-be-ppl.kodingin.id";

/**
 * Membuat URL dokumen berdasarkan role user dan tipe dokumen.
 * @param {string} role - "Driver" atau "Pengelola Wisata"
 * @param {string} userId - UUID user
 * @param {string} type - jenis dokumen: "ktp" | "sim" | "stnk"
 * @param {string} filename - nama file lengkap dari BE
 */
export const getDocumentUrl = (role, userId, type, filename) => {
  if (!role || !userId || !filename) return null;

  // Jika filename sudah mengandung path storage lengkap
  if (filename.startsWith("/storage") || filename.startsWith("storage")) {
    return `${BASE_URL}${filename}`;
  }

  // 🔹 Driver
  if (role === "Driver") {
    return `${BASE_URL}/storage/driver_documents/${userId}/${filename}`;
  }

  // 🔹 Pengelola Wisata
  if (role === "Pengelola Wisata") {
    return `${BASE_URL}/storage/tour_manager_documents/${userId}/${filename}`;
  }

  return null;
};
