import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import Navbar from "../../Components/Fragments/Common/Navbar";
import Icon from "../../Components/Elements/Media/Icon";
import Image from "../../Components/Elements/Media/Image";
import { Share2, Star, MapPin } from "lucide-react";
import { useDetailDestination } from "../../Hooks/Destination/useDetailDestination";
import ModalShare from "../../Components/Fragments/Modal/ModalShare";
import LoadingGenerate from "../../Components/Elements/Common/LoadingGenerate";

const currency = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(n || 0);

const DestinationDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { destination, loading, fetchDestinationDetail } =
    useDetailDestination();

  const [showShareModal, setShowShareModal] = useState(false);

  useEffect(() => {
    if (id) {
      fetchDestinationDetail(id);
    }
  }, [id, fetchDestinationDetail]);

  const imageUrl = destination?.image_url
    ? destination.image_url
    : destination?.image
    ? `http://localhost:8000/storage/${destination.image}`
    : "/images/placeholder.jpg";

  if (loading && !destination) {
    return (
      <LoadingGenerate isOpen={true} message="Memuat detail destinasi..." />
    );
  }

  if (!destination) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 pt-28 pb-16 text-center">
          <h1 className="text-2xl font-bold">Destinasi Tidak Ditemukan</h1>
          <button
            onClick={() => navigate("/destination")}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Kembali ke Daftar Destinasi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-28 pb-16">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white mx-4 md:mx-8 mb-8">
          <Image
            src={imageUrl}
            alt={destination.name}
            className="w-full h-[360px] md:h-[420px] object-cover"
          />
        </div>

        <div className="px-4 md:px-8">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 line-clamp-2 mb-3">
                {destination.name}
              </h1>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Icon icon={MapPin} size={16} />
                <span>{destination.address}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Icon
                  icon={Star}
                  className="text-yellow-400 fill-yellow-400"
                  size={16}
                />
                <span>{destination.rating || "4.5"}</span>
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

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10 px-4 md:px-8">
          <div>
            <div className="rounded-2xl border shadow-sm bg-white p-5 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg h-full">
              <h2 className="font-semibold text-gray-900 mb-3">
                TENTANG DESTINASI
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {destination.description ||
                  "Tidak ada deskripsi untuk destinasi ini."}
              </p>
            </div>
          </div>

          <div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg h-full">
              <h2 className="font-semibold text-gray-900 mb-4">
                INFORMASI TIKET
              </h2>
              <div className="text-pink-600 text-2xl md:text-3xl font-bold mb-6">
                {currency(destination.ticket_price)}
                <span className="text-gray-500 text-base font-normal">
                  {" "}
                  / orang
                </span>
              </div>
              <button
                onClick={() => navigate("/register")}
                className="w-full h-12 rounded-full bg-[#2083FF] text-white font-semibold shadow transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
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
          tour={destination}
        />
      )}
    </div>
  );
};

export default DestinationDetailPage;
