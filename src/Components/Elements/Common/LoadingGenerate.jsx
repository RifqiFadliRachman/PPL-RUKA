import React from "react";

const LoadingGenerate = ({ isOpen = false, message = "Sedang Proses.." }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex flex-col items-center gap-3 bg-white px-6 py-5 rounded-xl shadow-lg border border-gray-100">
        <div className="w-8 h-8 rounded-full border-4 border-[#556fb5]/20 border-t-[#556fb5] animate-spin" />
        <div className="text-[#556fb5] font-semibold text-sm">{message}</div>
      </div>
    </div>
  );
};

export default LoadingGenerate;


