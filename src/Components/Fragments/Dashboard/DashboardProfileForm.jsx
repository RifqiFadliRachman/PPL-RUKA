import React, { useState, useEffect } from "react";
import ModalResponse from "../Modal/ModalResponse";

// Komponen FormField tetap sama
const FormField = ({ label, value, name, type = "text", isEditing, onChange }) => (
  <div>
    <label className="block text-sm mb-1 text-gray-600 font-medium">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      readOnly={!isEditing}
      onChange={onChange}
      className={`w-full px-4 py-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors ${
        isEditing
          ? "bg-white border-gray-300"
          : "bg-gray-100 border-gray-200 pointer-events-none"
      }`}
    />
  </div>
);

const DashboardProfileForm = ({ user, isEditing }) => {
  const [formData, setFormData] = useState({
    name: user?.name || "Pengguna Google",
    birthDate: user?.birthDate || "",
    email: user?.email || "user@gmail.com",
    phone: user?.phone || "",
    password: "●●●●●●●●",
    gender: user?.gender || "",
    address: user?.address || "",
  });

  // === BARU: State untuk mengontrol Modal Sukses ===
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [successModalTitle, setSuccessModalTitle] = useState("");

  useEffect(() => {
    if (user) {
      setFormData((prevData) => ({
        ...prevData,
        name: user.name || prevData.name,
        email: user.email || prevData.email,
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };
  
  // === BARU: Fungsi untuk menangani Submit Form ===
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isEditing) return;

    try {
      // 1. Simulasikan panggilan API untuk menyimpan data (GANTI DENGAN LOGIC API ASLI)
      console.log("Menyimpan data:", formData);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulasi loading 1 detik

      // 2. Jika sukses: Tampilkan modal
      setSuccessModalTitle("Data Berhasil Diubah");
      setIsSuccessModalOpen(true);
      
      // Catatan: Setelah ini, Anda mungkin ingin mengubah isEditing menjadi false lagi.

    } catch (error) {
      console.error("Gagal menyimpan data:", error);
      // Di sini, Anda bisa memanggil ModalResponse untuk error
    }
  };
  
  // === BARU: Fungsi penutup modal (dipanggil oleh onConfirm) ===
  const handleCloseSuccessModal = () => {
    setIsSuccessModalOpen(false);
    // Tempatkan logic setelah penutupan modal di sini (misalnya: refresh data, redirect, dll.)
    console.log("Modal Sukses ditutup. Lanjutkan.");
  };

  return (
    <>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <h3 className="text-xl font-semibold text-blue-600 mb-6">Informasi Pribadi</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <FormField label="Nama Lengkap" name="name" value={formData.name} isEditing={isEditing} onChange={handleChange} />
            <FormField label="Tanggal Lahir" name="birthDate" value={formData.birthDate} isEditing={isEditing} onChange={handleChange} type="date" />
            <FormField label="Email" name="email" value={formData.email} isEditing={isEditing} onChange={handleChange} type="email" />
            <FormField label="Nomor Telepon" name="phone" value={formData.phone} isEditing={isEditing} onChange={handleChange} />
            {/* Kata sandi biasanya tidak diedit di form profil utama, tapi kita biarkan dulu */}
            <FormField label="Kata Sandi" name="password" value={formData.password} isEditing={isEditing} onChange={handleChange} type="password" />
            <FormField label="Jenis Kelamin" name="gender" value={formData.gender} isEditing={isEditing} onChange={handleChange} />
          </div>
        </div>

        <div className="pt-6 border-t border-gray-100">
          <h3 className="text-xl font-semibold text-blue-600 mb-6">Alamat</h3>
          <FormField label="Alamat Lengkap" name="address" value={formData.address} isEditing={isEditing} onChange={handleChange} />
        </div>
        
        {/* Tombol Simpan/Submit hanya muncul saat sedang mengedit */}
        {isEditing && (
            <div className="pt-6">
                <button
                    type="submit"
                    className="w-full md:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-150 shadow-md"
                >
                    Simpan Perubahan
                </button>
            </div>
        )}
      </form>
      
      <ModalResponse
        isOpen={isSuccessModalOpen}
        onConfirm={handleCloseSuccessModal} // Dipanggil saat tombol diklik atau auto-close
        onClose={handleCloseSuccessModal} // Opsional, tapi praktik yang baik
        type="custom-success" // Menggunakan tipe yang memiliki desain ikon dan tombol kustom
        titleOverride={successModalTitle} // Menggunakan state untuk judul dinamis
        message="Perubahan data Anda telah disimpan dengan sukses."
        confirmText="Lanjutkan"
        autoClose={true} // Jika Anda ingin fitur hitungan mundur
        countdownSeconds={3} 
      />
    </>
  );
};

export default DashboardProfileForm;
