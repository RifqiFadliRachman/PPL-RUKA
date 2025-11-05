import { useState } from "react";

export const useActionModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isErrorOpen, setIsErrorOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  const confirm = async (callback) => {
    setLoading(true);
    setErrorMessage(""); // reset error
    try {
      const result = await callback();
      if (result === true) {
        setIsSuccessOpen(true);
        setIsOpen(false);
      } else if (typeof result === "string") {
        setErrorMessage(result);
        setIsErrorOpen(true);
      }
    } catch {
      setErrorMessage("Terjadi kesalahan saat menyimpan data.");
      setIsErrorOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const closeSuccess = () => setIsSuccessOpen(false);
  const closeError = () => setIsErrorOpen(false);

  return {
    isOpen,
    isSuccessOpen,
    isErrorOpen,
    errorMessage,
    loading,
    open,
    close,
    confirm,
    closeSuccess,
    closeError,
  };
};
