import React from "react";

const BlockedAccess = ({ status }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-6">
      <div className="bg-white rounded-2xl p-6 shadow-lg max-w-md w-full">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-16 h-16 text-red-500 mx-auto mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3m0 4h.01M12 5a7 7 0 017 7v2a7 7 0 01-14 0v-2a7 7 0 017-7z"
          />
        </svg>
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {status === 'pending' ? 'Tunggu Verifikasi' : 'Akun Anda Ditolak'}
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          {status === "pending"
            ? "Akun Anda masih dalam proses verifikasi. Silakan tunggu konfirmasi dari admin."
            : "Akun Anda ditolak. Silakan hubungi admin untuk informasi lebih lanjut."}
        </p>
        <div className="flex flex-col gap-2">
          {/* <button
            onClick={() => alert("Silakan hubungi admin")}
            className="bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-all"
          >
            Hubungi Admin
          </button> */}
          <button
            onClick={() => (window.location.href = "/logout")}
            className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-100 transition-all"
          >
            Keluar
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlockedAccess;
