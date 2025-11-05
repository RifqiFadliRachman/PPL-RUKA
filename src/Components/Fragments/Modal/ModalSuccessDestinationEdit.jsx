import React from "react";
import { X } from "lucide-react";

const ModalSuccessDestinationEdit = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div className="relative bg-white rounded-2xl shadow-2xl z-10 w-full max-w-sm mx-4 p-8 text-center">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
          <X size={18} />
        </button>
        <div className="mx-auto mb-4 w-16 h-16 rounded-full border-4 border-green-300 flex items-center justify-center">
          <div className="w-7 h-7 border-b-4 border-r-4 border-green-500 rotate-45 -translate-y-[2px]" style={{ borderTopColor: 'transparent', borderLeftColor: 'transparent' }} />
        </div>
        <h3 className="text-base font-extrabold text-gray-900">Destinasi Berhasil Diperbarui</h3>
        <p className="text-xs text-gray-500 mt-2">Destinasi ini telah berhasil diperbarui ke Daftar Destinasi.</p>
      </div>
    </div>
  );
};

export default ModalSuccessDestinationEdit;



