import React, { memo } from "react";
import { X } from "lucide-react";

const ModalCreate = memo(
  ({
    isOpen,
    onClose,
    title,
    icon: Icon,
    children,
    maxWidth = "max-w-3xl",
  }) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-[9998] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
          onClick={onClose}
          aria-hidden="true"
        />

        <div className="flex items-center justify-center w-full h-full px-4 md:px-8 lg:px-16">
          <div
            className={`relative bg-white rounded-xl shadow-2xl z-10 transform transition-all duration-300 animate-slideUp ${maxWidth} w-full max-h-[90vh] flex flex-col`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 flex-shrink-0">
              <div className="flex items-center space-x-3">
                {Icon && (
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                )}
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 px-12 py-6 overflow-y-auto">{children}</div>
          </div>
        </div>
      </div>
    );
  }
);

ModalCreate.displayName = "ModalCreate";

export default ModalCreate;
