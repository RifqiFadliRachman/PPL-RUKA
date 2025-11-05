import React from "react";
import { Share2, ArrowRight, Star } from "lucide-react";
import Image from "../../Elements/Media/Image";
import Icon from "../../Elements/Media/Icon";
import Heading from "../../Elements/Text/Heading";
import Paragraph from "../../Elements/Text/Paragraph";

const DestinationCard = ({
  destination = {},
  onShareClick = () => {},
  onCardClick = () => {},
  className = "",
  ...props
}) => {
  const { id, name, address, image_url, image, rating, ticket_price } =
    destination;

  const imageUrl = image_url
    ? image_url
    : image
    ? `http://localhost:8000/storage/${image}`
    : "/images/placeholder.jpg";

  const safeTitle = name || "Destinasi Menarik";
  const safeDescription =
    address || "Deskripsi untuk destinasi ini belum tersedia.";
  const safePrice = ticket_price || 0;
  const safeRating = rating || 4.5;

  const formatPrice = (priceValue) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(priceValue);
  };

  const handleShareClick = (e) => {
    e.stopPropagation();
    onShareClick(destination);
  };

  return (
    <div
      className={`bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer transform hover:-translate-y-1 ${className}`}
      onClick={() => onCardClick(id)}
      {...props}
    >
      <div className="relative px-6 pt-6">
        <div className="relative overflow-hidden rounded-3xl h-64 md:h-72">
          <Image
            src={imageUrl}
            alt={safeTitle}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
          <button
            onClick={handleShareClick}
            className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
          >
            <Icon icon={Share2} size={20} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="p-6 pt-8 space-y-4">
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
                onCardClick(id);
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

export default DestinationCard;
