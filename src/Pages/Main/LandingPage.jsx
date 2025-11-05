import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  ArrowRight,
  Car,
  Shield,
  Clock,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Navbar from "../../Components/Fragments/Common/Navbar";
import RegisterModal from "../../Components/Fragments/Modal/ModalRegistration";
import TourCard from "../../Components/Fragments/Tour/TourCard";
import ModalShare from "../../Components/Fragments/Modal/ModalShare";
import LoadingGenerate from "../../Components/Elements/Common/LoadingGenerate";
import { useTourPackages } from "../../Hooks/TourPackage/useTourPackages";

const LandingPage = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedTour, setSelectedTour] = useState(null);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const {
    packages: tourPackages,
    loading,
    fetchTourPackages,
  } = useTourPackages();

  useEffect(() => {
    fetchTourPackages({ limit: 6, status: "publish" });
  }, [fetchTourPackages]);

  const handleShareClick = (tour) => {
    setSelectedTour(tour);
    setShowShareModal(true);
  };

  const adventureWords = [
    "Memukau",
    "Menawan",
    "Mengagumkan",
    "Menakjubkan",
    "Spektakuler",
    "Eksotis",
    "Magis",
    "Indah",
    "Cantik",
    "Berkelanjutan",
  ];

  const backgroundColors = [
    "bg-green-200",
    "bg-blue-200",
    "bg-purple-200",
    "bg-orange-200",
    "bg-pink-200",
    "bg-yellow-200",
    "bg-indigo-200",
    "bg-rose-200",
    "bg-cyan-200",
    "bg-emerald-200",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % adventureWords.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [adventureWords.length]);

  const features = [
    {
      icon: Car,
      title: "Driver Profesional",
      desc: "Driver lokal berpengalaman dan ramah siap menemani perjalanan Anda.",
    },
    {
      icon: Shield,
      title: "Aman & Terpercaya",
      desc: "Sistem verifikasi ketat untuk keamanan dan kenyamanan Anda.",
    },
    {
      icon: Clock,
      title: "Fleksibel",
      desc: "Atur jadwal sesuai kebutuhan, booking kapan saja.",
    },
  ];

  const totalSlides =
    tourPackages.length > 0 ? Math.ceil(tourPackages.length / 3) : 1;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const testimonials = [
    {
      name: "Dewi Anggraini",
      text: "Sangat puas! Driver-nya ramah dan rutenya menarik. Pengalaman yang tak terlupakan di Bandung.",
      rating: 5,
    },
    {
      name: "Fajar Nugraha",
      text: "Aplikasi ini bikin perjalanan wisata lebih gampang. Semua driver-nya profesional dan tepat waktu!",
      rating: 4.8,
    },
    {
      name: "Lia Prameswari",
      text: "Suka banget sama rekomendasi destinasinya. Sudut Bandung emang keren!",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <LoadingGenerate isOpen={loading} message="Memuat data..." />
      <Navbar onOpenRegisterModal={() => setShowRegisterModal(true)} />

      <section className="relative flex items-center h-screen px-6 lg:px-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/bandung1.png"
            alt="Bandung City"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-900 opacity-25"></div>
        </div>
        <div className="max-w-6xl mx-auto flex flex-col justify-center w-full relative z-10">
          <div className="max-w-2xl text-left">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="px-4 py-2 bg-yellow-300 text-black font-bold text-4xl rounded-xl">
                Petualangan
              </span>
              <span
                className={`px-4 py-2 text-black font-bold text-4xl rounded-xl transition-all duration-500 ${backgroundColors[currentWordIndex]}`}
                style={{ minWidth: "fit-content", display: "inline-block" }}
              >
                {adventureWords[currentWordIndex]}
              </span>
            </div>
            <div className="mb-6">
              <span className="px-4 py-2 bg-green-200 text-black font-bold text-4xl rounded-xl">
                Pengalaman Murni.
              </span>
            </div>
            <p className="text-white text-lg mb-8 max-w-2xl leading-relaxed">
              Kami percaya perjalanan haruslah mudah. Jelajahi koleksi
              perjalanan pilihan kami, dirancang untuk membuat setiap momen di
              Kota Kembang terasa mulus dan tak terlupakan.
            </p>
            <button
              onClick={() => navigate("/tour")}
              className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-50 transition-all hover:shadow-xl hover:scale-105 shadow-lg"
            >
              Jelajahi Sudut Bandung
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-20 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Why Choose Us?
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Kami berkomitmen memberikan pengalaman terbaik untuk perjalanan
            wisata Anda.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl border border-gray-200 bg-white hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 mx-auto bg-pink-100 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-20 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Paket Wisata Populer
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Jelajahi keindahan Bandung dengan paket wisata pilihan terbaik kami.
          </p>
          <div className="relative">
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                  <div
                    key={slideIndex}
                    className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-3 gap-8 px-4"
                  >
                    {tourPackages
                      .slice(slideIndex * 3, slideIndex * 3 + 3)
                      .map((pkg) =>
                        pkg ? (
                          <TourCard
                            key={pkg.id}
                            tour={pkg}
                            onBookClick={(id) => navigate(`/tour/${id}`)}
                            onShareClick={handleShareClick}
                            className="h-full"
                          />
                        ) : null
                      )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-blue-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-10">
            Apa Kata Mereka?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition-all"
              >
                <div className="flex justify-center mb-3">
                  {Array.from({ length: Math.round(item.rating) }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-yellow-400"
                      />
                    )
                  )}
                </div>
                <p className="text-gray-700 italic mb-6">“{item.text}”</p>
                <p className="text-pink-600 font-semibold">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tour" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Jelajahi Paket Tour Kami
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Temukan berbagai paket wisata menarik yang siap menemani perjalanan
            Anda di Bandung.
          </p>
          <button
            onClick={() => navigate("/tour")}
            className="inline-flex items-center gap-2 px-8 py-4 bg-pink-600 text-white rounded-full font-semibold hover:bg-pink-700 transition-all hover:shadow-lg"
          >
            Lihat Semua Paket <ArrowRight size={20} />
          </button>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-br from-pink-500 to-pink-600 text-center text-white">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
          Siap Memulai Petualangan?
        </h2>
        <p className="text-lg text-pink-100 mb-10">
          Daftar sekarang dan dapatkan pengalaman wisata yang tak terlupakan!
        </p>
        <button
          onClick={() => navigate("/register")}
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-pink-600 rounded-full font-semibold hover:bg-pink-50 transition-all hover:shadow-lg"
        >
          Daftar Gratis <ArrowRight size={20} />
        </button>
      </section>

      <footer className="py-12 px-6 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-pink-600 font-bold text-xl">
            <span>🏔️</span> Sudut Bandung
          </div>
          <p className="text-gray-600 text-sm">
            © 2025 Sudut Bandung. Platform wisata lokal terpercaya.
          </p>
        </div>
      </footer>

      {showRegisterModal && (
        <RegisterModal onClose={() => setShowRegisterModal(false)} />
      )}
      {showShareModal && selectedTour && (
        <ModalShare
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          tour={selectedTour}
        />
      )}
    </div>
  );
};

export default LandingPage;
