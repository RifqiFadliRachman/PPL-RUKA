import React, { useState, useEffect, memo } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

const AUTH_IMAGES = [
  "/images/bandung1.png",
  "/images/bandung2.png",
  "/images/bandung3.png",
];

const CAROUSEL_INTERVAL = 4000;

const ImageCarousel = memo(({ images }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, CAROUSEL_INTERVAL);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden h-screen sticky top-0">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Bandung ${index + 1}`}
          loading={index === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-black/20" />

      <div className="absolute top-6 left-6 z-10">
        <img
          src="/images/LOGO.svg"
          alt="Sudut Bandung Logo"
          className="h-10"
          loading="eager"
        />
      </div>

      <div className="absolute bottom-10 left-10 z-10 text-white max-w-md">
        <h1 className="text-3xl font-bold mb-2">Eksplor Bandung</h1>
        <p className="text-sm opacity-90">
          Ayo nikmati waktu liburan di Bandung!
        </p>

        <div className="flex gap-2 mt-5">
          {images.map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === current ? "bg-white w-6" : "bg-white/50 w-3"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
});

ImageCarousel.displayName = "ImageCarousel";

const AuthLayout = ({ children, title, subtitle }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-white overflow-hidden">
      <ImageCarousel images={AUTH_IMAGES} />

      <div className="w-full lg:w-1/2 flex bg-white">
        <div className="w-full h-screen overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-8 lg:p-16">
            <div className="w-full max-w-md space-y-8 py-8">
              <button
                onClick={() => navigate("/")}
                className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors group"
                aria-label="Kembali ke beranda"
              >
                <ArrowLeft
                  size={20}
                  className="group-hover:-translate-x-1 transition-transform"
                />
                <span className="text-sm font-medium">Kembali</span>
              </button>

              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-[#556FB5]">{title}</h2>
                <p className="text-gray-600 text-sm">{subtitle}</p>
              </div>

              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
