import React from "react";

const Spinner = ({ message = "Memuat data..." }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white gap-4">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-blue-600 font-bold text-lg"></span>
        </div>
      </div>
      <p className="text-gray-600 text-sm animate-pulse">{message}</p>
    </div>
  );
};

export default Spinner;
