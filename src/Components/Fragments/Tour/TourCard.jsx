import React, { useState, useEffect, useMemo } from "react";
import {
  Share2,
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "../../Elements/Media/Image";
import Icon from "../../Elements/Media/Icon";
import Heading from "../../Elements/Text/Heading";
import Paragraph from "../../Elements/Text/Paragraph";

const TourCard = ({
  tour = {},
  onShareClick = () => {},
  onBookClick = () => {},
  className = "",
  ...props
}) => {
  const { id, name: title, total_price: price, rating, destinations } = tour;

  const carouselImages = useMemo(() => {
    if (!destinations || destinations.length === 0) {
      return ["/images/korosel1.jpg"];
    }
    const images = destinations
      .map((dest) => {
        if (dest.image_url) return dest.image_url;
        if (dest.image) return `http://localhost:8000/storage/${dest.image}`;
        return null;
      })
      .filter(Boolean);
    return images.length > 0 ? images : ["/images/korosel1.jpg"];
  }, [destinations]);

  const [currentImageIndex, setCurrentImageIndex] = useState(() => {
    if (carouselImages.length === 0) return 0;
    return Math.floor(Math.random() * carouselImages.length);
  });

  useEffect(() => {
    if (carouselImages.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % carouselImages.length
      );
    }, 3000);

    return () => clearInterval(timer);
  }, [carouselImages.length]);

  const safeTitle = title || "Paket Wisata Menarik";
  const safeDescription =
    destinations?.[0]?.address ||
    "Deskripsi untuk paket wisata ini belum tersedia.";
  const safePrice = price || 0;
  const safeRating = rating || 4.5;

  const formatPrice = (priceValue) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(priceValue);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
    );
  };

  const handleShareClick = (e) => {
    e.stopPropagation();
    onShareClick(tour);
  };

  const handleDotClick = (e, index) => {
    e.stopPropagation();
    setCurrentImageIndex(index);
  };

  return (
    <div
      className={`bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer transform hover:-translate-y-1 ${className}`}
      onClick={() => onBookClick(id)}
      {...props}
    >
      <div className="relative px-6 pt-6">
        <div className="relative overflow-hidden rounded-3xl h-64 md:h-72">
          <Image
            src={carouselImages[currentImageIndex]}
            alt={safeTitle}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />

          {carouselImages.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-white/80 rounded-full hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
              >
                <Icon icon={ChevronLeft} size={16} className="text-gray-600" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-white/80 rounded-full hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
              >
                <Icon icon={ChevronRight} size={16} className="text-gray-600" />
              </button>
            </>
          )}

          <button
            onClick={handleShareClick}
            className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
          >
            <Icon icon={Share2} size={20} className="text-gray-600" />
          </button>
        </div>

        {carouselImages.length > 1 && (
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => handleDotClick(e, index)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    index === currentImageIndex ? "bg-gray-500" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-6 pt-10 space-y-4">
        <div>
          <Heading
            level={3}
            className="text-xl font-bold text-gray-900 mb-2 line-clamp-2"
          >
            {safeTitle}
          </Heading>
          <Paragraph className="text-gray-600 text-sm line-clamp-3">
            {safeDescription}
          </Paragraph>
        </div>

        <div className="bg-white rounded-xl p-4 border border-gray-200 transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between gap-4">
            <div className="text-lg font-bold text-gray-900">
              {formatPrice(safePrice)}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onBookClick(id);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-full text-sm font-semibold transition-all transform hover:-translate-y-0.5 shadow hover:shadow-md"
            >
              Book Now
              <Icon icon={ArrowRight} size={14} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-sm text-gray-600 font-medium">RATING</span>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Icon
                key={i}
                icon={Star}
                size={16}
                className={
                  i < Math.floor(safeRating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourCard;
