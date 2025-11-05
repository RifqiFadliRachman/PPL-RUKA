export const validateImage = (file) => {
  const errors = [];
  const maxSize = 2 * 1024 * 1024; // 2MB
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

  if (!file) {
    errors.push("File tidak ditemukan");
    return { valid: false, errors };
  }

  if (!allowedTypes.includes(file.type)) {
    errors.push("Format file tidak didukung. Gunakan JPG, PNG, atau WEBP");
  }

  if (file.size > maxSize) {
    errors.push("Ukuran file maksimal 2MB");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

export const getImagePreview = (file) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("No file provided"));
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

export const compressImage = async (file, maxWidth = 800) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            resolve(new File([blob], file.name, { type: file.type }));
          },
          file.type,
          0.85
        );
      };

      img.onerror = reject;
    };

    reader.onerror = reject;
  });
};
