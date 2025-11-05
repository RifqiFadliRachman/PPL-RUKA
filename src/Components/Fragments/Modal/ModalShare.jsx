import React, { useState, useEffect } from "react";
import { X, Copy, MessageCircle, Instagram } from "lucide-react";
import Icon from "../../Elements/Media/Icon";

const ModalShare = ({ isOpen, onClose, tour }) => {
  const [copyText, setCopyText] = useState("Copy link");
  const tourUrl = `${window.location.origin}/tour/${tour.id}`;

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => setCopyText("Copy link"), 300);
    }
  }, [isOpen]);

  const handleCopy = () => {
    navigator.clipboard.writeText(tourUrl);
    setCopyText("Disalin!");
    setTimeout(() => setCopyText("Copy link"), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-xl w-[340px] p-6 m-4">
        <button
          className="absolute right-3 top-3 p-2 rounded-full hover:bg-gray-100"
          onClick={onClose}
        >
          <Icon icon={X} size={20} />
        </button>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Bagikan Paket Wisata
        </h3>
        <p className="text-sm text-gray-500 line-clamp-1 mb-6">{tour.name}</p>
        <div className="flex items-center justify-around">
          <button
            onClick={handleCopy}
            className="flex flex-col items-center gap-2 p-4 rounded-xl text-center group"
          >
            <span className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gray-200 transition-colors">
              <Icon icon={Copy} className="text-gray-700" size={24} />
            </span>
            <span className="text-sm text-gray-800 font-medium">
              {copyText}
            </span>
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `Lihat paket wisata menarik: ${tour.name}\n${tourUrl}`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-2 p-4 rounded-xl text-center group"
          >
            <span className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors">
              <Icon icon={MessageCircle} className="text-green-600" size={24} />
            </span>
            <span className="text-sm text-gray-800 font-medium">WhatsApp</span>
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-2 p-4 rounded-xl text-center group"
          >
            <span className="w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center group-hover:bg-pink-200 transition-colors">
              <Icon icon={Instagram} className="text-pink-600" size={24} />
            </span>
            <span className="text-sm text-gray-800 font-medium">Instagram</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ModalShare;
