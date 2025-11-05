import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router";
import Navbar from "../../Components/Fragments/Common/Navbar";
import Icon from "../../Components/Elements/Media/Icon";
import Image from "../../Components/Elements/Media/Image";
import {
  ChevronLeft,
  ChevronRight,
  Share2,
  Star,
  CheckCircle2,
} from "lucide-react";
import { useDetailTourPackage } from "../../Hooks/TourPackage/useDetailTourPackage";
import ModalShare from "../../Components/Fragments/Modal/ModalShare";
import LoadingGenerate from "../../Components/Elements/Common/LoadingGenerate";

const currency = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(n || 0);

const TourDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    tourPackage: tour,
    loading,
    fetchTourPackageDetail,
  } = useDetailTourPackage();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showShareModal, setShowShareModal] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (id) {
      fetchTourPackageDetail(id);
    }
  }, [id, fetchTourPackageDetail]);

  const thumbnails = useMemo(() => {
    if (!tour?.destinations) return [];
    return tour.destinations
      .map((dest) => {
        if (dest.image_url) return dest.image_url;
        if (dest.image) return `http://localhost:8000/storage/${dest.image}`;
        return null;
      })
      .filter(Boolean);
  }, [tour]);

  const packageDescription = useMemo(() => {
    if (!tour || !tour.destinations || tour.destinations.length === 0) {
      return tour?.description || "Tidak ada deskripsi untuk paket wisata ini.";
    }
    return tour.destinations
      .map((dest) => dest.description)
      .filter(Boolean)
      .join("\n\n---\n\n");
  }, [tour]);

  const next = () => setCurrentIndex((i) => (i + 1) % thumbnails.length);
  const prev = () =>
    setCurrentIndex((i) => (i - 1 + thumbnails.length) % thumbnails.length);

  if (loading && !tour) {
    return <LoadingGenerate isOpen={true} message="Memuat detail paket..." />;
  }

  if (!tour) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 pt-28 pb-16 text-center">
          <h1 className="text-2xl font-bold">Paket Wisata Tidak Ditemukan</h1>
          <button
            onClick={() => navigate("/tour")}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Kembali ke Daftar Paket
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-28 pb-16">
        <div
          className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white mx-4 md:mx-8 mb-8"
          style={{
            boxShadow:
              "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.8)",
          }}
        >
          <Image
            src={
              thumbnails.length > 0
                ? thumbnails[currentIndex]
                : "/images/placeholder.jpg"
            }
            alt={tour.name}
            className="w-full h-[360px] md:h-[420px] object-cover"
          />
          {thumbnails.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow"
                aria-label="Previous"
              >
                <Icon icon={ChevronLeft} />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow"
                aria-label="Next"
              >
                <Icon icon={ChevronRight} />
              </button>
              <div className="absolute inset-x-0 bottom-3 flex justify-center">
                <div className="flex gap-3 bg-white/90 backdrop-blur rounded-xl p-3 shadow-lg border border-white/50">
                  {thumbnails.slice(0, 5).map((src, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-16 w-24 overflow-hidden rounded-lg border-2 ${
                        idx === currentIndex
                          ? "border-pink-500"
                          : "border-transparent"
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${tour.name}-${idx}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="px-4 md:px-8">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 line-clamp-2 mb-3">
                {tour.name}
              </h1>
              <div className="text-pink-600 text-xl md:text-2xl font-bold mb-2">
                {currency(tour.total_price)}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Icon
                  icon={Star}
                  className="text-yellow-400 fill-yellow-400"
                  size={16}
                />
                <span>{tour.rating || "4.5"}</span>
              </div>
            </div>
            <button
              onClick={() => setShowShareModal(true)}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <Icon icon={Share2} />
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <div className="rounded-2xl border shadow-sm bg-white p-5 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h2 className="font-semibold text-gray-900 mb-3">
                TENTANG PAKET WISATA
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {packageDescription}
              </p>
              <div className="mt-4">
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="text-blue-600 text-sm font-medium flex items-center gap-1"
                >
                  {expanded ? "Lihat Lebih Sedikit" : "Lihat Rute Destinasi"}
                </button>
                {expanded && (
                  <div className="mt-3 space-y-3">
                    {tour.destinations.map((d, i) => (
                      <div
                        key={i}
                        className="rounded-xl border p-3 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow"
                      >
                        <div className="font-medium text-gray-900">
                          {i + 1}. {d.name}
                        </div>
                        <div className="text-sm text-gray-600">{d.address}</div>
                        <div className="text-sm text-gray-500">
                          Estimasi Durasi: {d.estimated_duration} menit
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h2 className="font-semibold text-gray-900 mb-4">FASILITAS</h2>
              {tour.facility && tour.facility.length > 0 ? (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 list-disc list-inside text-gray-800">
                  {tour.facility.map((f, index) => (
                    <li key={index} className="text-sm flex items-center gap-2">
                      <CheckCircle2
                        className="text-green-500 flex-shrink-0"
                        size={16}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">
                  Fasilitas untuk paket ini tidak tersedia.
                </p>
              )}
              <button
                onClick={() => navigate("/register")}
                className="mt-8 w-full h-12 rounded-full bg-[#2083FF] text-white font-semibold shadow transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                Pesan Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>

      {showShareModal && (
        <ModalShare
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          tour={tour}
        />
      )}
    </div>
  );
};

export default TourDetailPage;
