import React, { memo, useEffect } from "react";
import { Trash2, AlertTriangle, X } from "lucide-react";

const ModalDelete = memo(
  ({
    isOpen,
    onClose,
    onConfirm,
    title = "Delete Data",
    message,
    itemName,
    confirmText = "Yes, Delete",
    cancelText = "Cancel",
    loading = false,
  }) => {
    const defaultMessage = itemName
      ? `Are you sure you want to delete "${itemName}"? This action cannot be undone.`
      : "Are you sure you want to delete this data? This action cannot be undone.";

    const processedMessage = message || defaultMessage;
    const messageWithHighlight = itemName
      ? processedMessage.replace(
          `"${itemName}"`,
          `<span class="text-error font-semibold">"${itemName}"</span>`
        )
      : processedMessage;

    useEffect(() => {
      if (isOpen) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "unset";
      }

      return () => {
        document.body.style.overflow = "unset";
      };
    }, [isOpen]);

    const handleClose = () => {
      if (!loading) {
        onClose();
      }
    };

    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-[9998] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-lg"
          onClick={handleClose}
          aria-hidden="true"
        />

        <div className="flex items-center justify-center w-full h-full px-4">
          <div
            className="relative bg-white rounded-xl shadow-2xl z-10 transform transition-all duration-300 animate-slideUp max-w-md w-full flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Trash2 className="w-6 h-6 text-error" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              </div>
              <button
                onClick={handleClose}
                disabled={loading}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8">
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-red-100 mb-6">
                  <AlertTriangle className="h-12 w-12 text-error" />
                </div>

                <div className="mt-2">
                  <p
                    className="text-sm text-gray-600 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: messageWithHighlight }}
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 px-6 py-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-3 border-t border-gray-200 rounded-b-xl">
              <button
                type="button"
                onClick={handleClose}
                disabled={loading}
                className="w-full sm:w-auto inline-flex justify-center items-center rounded-lg px-6 py-2.5 bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-hover)] text-primary border border-gray-300 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-md"
              >
                {cancelText}
              </button>

              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className="w-full sm:w-auto inline-flex justify-center items-center rounded-lg border border-transparent shadow-sm px-6 py-2.5 bg-error text-sm font-semibold text-white hover:bg-error-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-error disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg"
              >
                {loading ? "Deleting..." : confirmText}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

ModalDelete.displayName = "ModalDelete";

export default ModalDelete;
