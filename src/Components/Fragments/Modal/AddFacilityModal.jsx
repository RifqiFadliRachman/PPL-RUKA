import React, { useState } from "react";
import { ArrowUp } from "lucide-react";

const AddFacilityModal = ({ isOpen, onClose, onSave }) => {
  const [facility, setFacility] = useState("");
  const [isInputFocused, setIsInputFocused] = useState(false);

  if (!isOpen) return null;

  const handleCancel = () => {
    setFacility("");
    setIsInputFocused(false);
    onClose?.();
  };

  const handleSave = () => {
    if (facility.trim()) {
      onSave?.(facility);
      setFacility("");
      setIsInputFocused(false);
      onClose?.();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSave();
    }
  };

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        @keyframes pulse-scale {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        .animated-button {
          animation: float 2s ease-in-out infinite;
        }
        .animated-button:hover {
          animation: pulse-scale 0.6s ease-in-out infinite;
        }
      `}</style>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50" onClick={handleCancel} aria-hidden="true" />

        <div className="relative bg-white rounded-2xl shadow-2xl z-10 w-full max-w-md mx-4 p-8">
          {/* Title - Centered */}
          <h3 className="text-center text-lg font-bold text-gray-900 mb-6">Tambah Fasilitas</h3>

          {/* Input Area with Button */}
          <div className="relative">
            <input
              type="text"
              value={facility}
              onChange={(e) => setFacility(e.target.value)}
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
              onKeyPress={handleKeyPress}
              placeholder="Masukkan nama fasilitas"
              className="w-full px-6 py-4 pr-20 rounded-full bg-gray-100 border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-gray-50 transition-all text-gray-900 placeholder-gray-400"
            />
            
            {/* Submit Button - Bottom Right Corner */}
            <button
              onClick={handleSave}
              disabled={!facility.trim()}
              className={`absolute right-2 bottom-2 w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed disabled:animate-none flex items-center justify-center transition-all duration-300 ${
                facility.trim() && !isInputFocused
                  ? "animated-button"
                  : ""
              } ${
                isInputFocused && facility.trim()
                  ? "animate-pulse"
                  : ""
              } hover:scale-110 active:scale-95`}
            >
              <ArrowUp size={20} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddFacilityModal;



