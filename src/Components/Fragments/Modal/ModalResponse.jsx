import React, { useEffect, memo } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, XCircle, AlertCircle, Info, X } from "lucide-react";

const MODAL_CONFIG = {
  success: {
    icon: CheckCircle2,
    color: "text-success",
    bgColor: "bg-success/10",
    borderColor: "border-success/20",
    title: "Berhasil",
  },
  error: {
    icon: XCircle,
    color: "text-error",
    bgColor: "bg-error/10",
    borderColor: "border-error/20",
    title: "Gagal",
  },
  warning: {
    icon: AlertCircle,
    color: "text-warning",
    bgColor: "bg-warning/10",
    borderColor: "border-warning/20",
    title: "Peringatan",
  },
  info: {
    icon: Info,
    color: "text-info",
    bgColor: "bg-info/10",
    borderColor: "border-info/20",
    title: "Informasi",
  },
};

const AUTO_CLOSE_DURATION = 3000;

const ModalResponse = memo(
  ({
    isOpen,
    onClose,
    onConfirm,
    type = "info",
    message,
    errors = [],
    disableAutoClose = false,
  }) => {
    const config = MODAL_CONFIG[type] || MODAL_CONFIG.info;
    const Icon = config.icon;

    useEffect(() => {
      if (!isOpen) return;

      // Jika disableAutoClose true, jangan buat timer
      if (disableAutoClose) return;

      const timer = setTimeout(() => {
        onConfirm?.();
        onClose?.();
      }, AUTO_CLOSE_DURATION);

      return () => clearTimeout(timer);
    }, [isOpen, onClose, onConfirm, disableAutoClose]);

    useEffect(() => {
      if (isOpen) {
        document.body.style.overflow = "hidden";
      }
      return () => {
        document.body.style.overflow = "unset";
      };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleBackdropClick = (e) => {
      if (e.target === e.currentTarget) {
        onConfirm?.();
        onClose?.();
      }
    };

    const handleClose = () => {
      onConfirm?.();
      onClose?.();
    };

    return createPortal(
      <div
        className="modal-backdrop flex items-center justify-center p-4 animate-fadeIn"
        onClick={handleBackdropClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-container animate-slideUp max-w-sm">
          <div className="p-6">
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center space-y-4">
              <div
                className={`${config.bgColor} ${config.borderColor} border-2 rounded-full p-4`}
              >
                <Icon size={48} className={config.color} strokeWidth={2} />
              </div>

              <div className="space-y-2">
                <h3
                  id="modal-title"
                  className={`text-xl font-bold ${config.color}`}
                >
                  {config.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {message}
                </p>
              </div>

              {errors.length > 0 && (
                <div className="w-full mt-4 p-4 bg-gray-50 rounded-lg text-left">
                  <p className="text-xs font-semibold text-gray-700 mb-2">
                    Detail Error:
                  </p>
                  <ul className="space-y-1">
                    {errors.map((error, index) => (
                      <li
                        key={index}
                        className="text-xs text-gray-600 flex items-start gap-2"
                      >
                        <span className="text-error mt-0.5">•</span>
                        <span>{error}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="w-full pt-2">
                <button
                  onClick={handleClose}
                  className={`modal-button-confirm w-full ${
                    type === "success"
                      ? "bg-success hover:bg-success-hover active:bg-success-active focus:ring-success"
                      : type === "error"
                      ? "bg-error hover:bg-error-hover active:bg-error-active focus:ring-error"
                      : type === "warning"
                      ? "bg-warning hover:bg-warning-hover active:bg-warning-active focus:ring-warning"
                      : "bg-info hover:bg-info-hover active:bg-info-active focus:ring-info"
                  }`}
                >
                  Tutup
                </button>
              </div>

              <p className="text-xs text-gray-400">
                Otomatis tertutup dalam 3 detik
              </p>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  }
);

ModalResponse.displayName = "ModalResponse";

export default ModalResponse;
