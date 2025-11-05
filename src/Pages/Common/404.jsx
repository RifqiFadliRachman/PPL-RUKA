import React from "react";
import { useNavigate } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#556FB5] via-[#3d5391] to-[#2f4070] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#E4508F] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center text-white max-w-2xl mx-auto animate-fadeIn">
        <div className="mb-8">
          <img
            src="/images/LOGO.svg"
            alt="Sudut Bandung Logo"
            className="h-20 w-auto mx-auto mb-6 drop-shadow-2xl"
          />
        </div>

        <h1 className="text-[180px] md:text-[240px] font-black mb-4 leading-none bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80 drop-shadow-2xl">
          404
        </h1>

        <div className="space-y-4 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold drop-shadow-lg">
            Halaman Tidak Ditemukan
          </h2>
          <p className="text-lg md:text-xl opacity-90 max-w-md mx-auto">
            Maaf, halaman yang Anda cari tidak dapat ditemukan atau telah
            dipindahkan.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center justify-center gap-2 px-8 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 border border-white/30"
          >
            <ArrowLeft
              size={20}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Kembali
          </button>

          <button
            onClick={() => navigate("/")}
            className="group flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-white/90 text-[#556FB5] font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            <Home
              size={20}
              className="group-hover:scale-110 transition-transform"
            />
            Ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
