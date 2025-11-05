import React, { useEffect, memo } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, Trash2, LogOut, X } from "lucide-react";

const CONFIRMATION_TYPES = {
  logout: {
    icon: LogOut,
    color: "text-warning",
    bgColor: "bg-warning/10",
    borderColor: "border-warning/20",
    title: "Konfirmasi Logout",
    defaultMessage: "Apakah Anda yakin ingin keluar dari akun?",
    confirmText: "Ya, Logout",
    confirmClass:
      "bg-warning hover:bg-warning-hover active:bg-warning-active focus:ring-warning",
  },
  delete: {
    icon: Trash2,
    color: "text-error",
    bgColor: "bg-error/10",
    borderColor: "border-error/20",
    title: "Konfirmasi Hapus",
    defaultMessage: "Apakah Anda yakin ingin menghapus data ini?",
    confirmText: "Ya, Hapus",
    confirmClass:
      "bg-error hover:bg-error-hover active:bg-error-active focus:ring-error",
  },
  default: {
    icon: AlertTriangle,
    color: "text-warning",
    bgColor: "bg-warning/10",
    borderColor: "border-warning/20",
    title: "Konfirmasi",
    defaultMessage: "Apakah Anda yakin ingin melanjutkan?",
    confirmText: "Ya, Lanjutkan",
    confirmClass:
      "bg-primary hover:bg-primary-hover active:bg-primary-active focus:ring-primary",
  },
};

const ModalConfirmation = memo(
  ({
    isOpen,
    onClose,
    onConfirm,
    type = "default",
    title,
    message,
    confirmText,
    cancelText = "Batal",
    loading = false,
  }) => {
    const config = CONFIRMATION_TYPES[type] || CONFIRMATION_TYPES.default;
    const Icon = config.icon;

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
      if (e.target === e.currentTarget && !loading) {
        onClose?.();
      }
    };

    const handleConfirm = () => {
      if (!loading) {
        onConfirm?.();
      }
    };

    const handleCancel = () => {
      if (!loading) {
        onClose?.();
      }
    };

    return createPortal(
      <div
        className="modal-backdrop flex items-center justify-center p-4 animate-fadeIn"
        onClick={handleBackdropClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-container animate-slideUp max-w-md">
          <div className="p-6">
            <button
              onClick={handleCancel}
              disabled={loading}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
                  {title || config.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {message || config.defaultMessage}
                </p>
              </div>

              <div className="flex gap-3 w-full pt-4">
                <button
                  onClick={handleCancel}
                  disabled={loading}
                  className="modal-button-cancel flex-1"
                >
                  {cancelText}
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={loading}
                  className={`modal-button-confirm flex-1 ${config.confirmClass}`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>Memproses...</span>
                    </span>
                  ) : (
                    confirmText || config.confirmText
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  }
);

ModalConfirmation.displayName = "ModalConfirmation";

export default ModalConfirmation;
