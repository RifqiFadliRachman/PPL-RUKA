import { X, Bus, ClipboardList } from "lucide-react";
import Button from "../../Elements/Buttons/Button";
import { useNavigate } from "react-router";
import React from "react";

const RegisterModal = ({ onClose }) => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-lg p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 hover:bg-gray-100 rounded-full"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-1">Pilih Jenis Registrasi</h2>
          <p className="text-gray-500 text-sm">
            Silakan pilih kategori yang sesuai dengan kebutuhan Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="border rounded-xl p-6 text-center transition-all duration-300 hover:border-blue-500 hover:shadow-lg flex flex-col justify-between h-full">
            <div>
              <div className="bg-blue-100 p-3 w-fit mx-auto rounded-full mb-4">
                <Bus size={28} className="text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Registrasi sebagai Driver</h3>
              <p className="text-gray-500 text-sm">
                Daftar sebagai driver untuk memberikan layanan transportasi
                wisatawan menjelajahi destinasi.
              </p>
            </div>
            <div className="mt-6">
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate("/register/driver")}
                fullWidth
              >
                Pilih Driver
              </Button>
            </div>
          </div>

          <div className="border rounded-xl p-6 text-center transition-all duration-300 hover:border-pink-500 hover:shadow-lg flex flex-col justify-between h-full">
            <div>
              <div className="bg-pink-100 p-3 w-fit mx-auto rounded-full mb-4">
                <ClipboardList size={28} className="text-pink-600" />
              </div>
              <h3 className="font-semibold mb-2">
                Registrasi sebagai Pengelola Wisata
              </h3>
              <p className="text-gray-500 text-sm">
                Daftar sebagai pengelola untuk mengelola destinasi wisata dan
                memberikan pengalaman terbaik bagi pengunjung.
              </p>
            </div>
            <div className="mt-6">
              <Button
                variant="secondary"
                size="md"
                onClick={() => navigate("/register/pengelola")}
                fullWidth
                className="bg-pink-500 hover:bg-pink-600 text-white"
              >
                Pilih Pengelola
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterModal;
