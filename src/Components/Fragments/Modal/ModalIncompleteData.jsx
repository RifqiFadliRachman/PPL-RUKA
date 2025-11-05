import React from "react";
import { X } from "lucide-react";

const ModalIncompleteData = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div className="relative bg-white rounded-2xl shadow-2xl z-10 w-full max-w-sm mx-4 p-8 text-center">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
          <X size={18} />
        </button>
        <div className="mx-auto mb-4 w-16 h-16 rounded-full border-4 border-pink-300 flex items-center justify-center">
          <div className="w-7 h-7 rounded-full border-4 border-pink-500 relative">
            <div className="absolute inset-0 m-auto w-7 h-1 bg-pink-500 rotate-45 top-1/2 -translate-y-1/2" />
          </div>
        </div>
        <h3 className="text-base font-extrabold text-gray-900">Data Belum Lengkap</h3>
        <p className="text-xs text-gray-500 mt-2">Mohon periksa kembali dan pastikan semua kolom yang wajib diisi telah terisi sebelum menyimpan.</p>
        <button onClick={onClose} className="mt-4 px-5 py-2 rounded-lg bg-[#556fb5] text-white text-sm hover:bg-[#4659a0]">Coba lagi</button>
      </div>
    </div>
  );
};

export default ModalIncompleteData;



