import React from "react";
import { useNavigate } from "react-router";

const BaseRegisterLayout = ({ title, subtitle, children }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 px-4 pt-6 relative">
      {/* Logo — Absolute */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-8 max-sm:left-1/2 max-sm:-translate-x-1/2 flex items-center gap-2 transition-transform hover:scale-105 focus:outline-none"
      >
        <img
          src="/images/LOGO.svg"
          alt="Logo Sudut Bandung"
          className="h-10 w-auto"
        />
      </button>

      {/* Konten tengah */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 max-md:mt-20">
          <h1 className="text-3xl font-bold text-blue-800 font-poppins">
            {title}
          </h1>
          <p className="text-gray-600 font-poppins">{subtitle}</p>
        </div>

        {/* Form */}
        {children}
      </div>
    </div>
  );
};

export default BaseRegisterLayout;
