import React from "react";
import { X, Trash2 } from "lucide-react";

const ModalDeleteDestination = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div className="relative bg-white rounded-2xl shadow-2xl z-10 w-full max-w-sm mx-4 p-8 text-center">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
          <X size={18} />
        </button>
        <div className="mx-auto mb-4 w-16 h-16 rounded-full border-4 border-red-300 flex items-center justify-center">
          <Trash2 size={28} className="text-red-500" />
        </div>
        <h3 className="text-base font-extrabold text-gray-900">Apakah anda yakin akan menghapus ini</h3>
        <div className="flex items-center justify-center gap-3 mt-6">
          <button onClick={onClose} className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm hover:bg-gray-50">Batal</button>
          <button onClick={onConfirm} className="px-5 py-2 rounded-lg bg-red-500 text-white text-sm hover:bg-red-600">Ya</button>
        </div>
      </div>
    </div>
  );
};

export default ModalDeleteDestination;

