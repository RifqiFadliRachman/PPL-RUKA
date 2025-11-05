import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import Input from "../../../Elements/Inputs/Input";
import Button from "../../../Elements/Buttons/Button";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_KTP_TYPES = [
  "image/jpeg",
  "image/png",
  "image/jpg",
  "application/pdf",
];

const RegisterPengelolaForm = ({
  onSubmit,
  onCancel,
  serverErrors = {},
  onClearServerError,
}) => {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const hadServerErrors = useRef(false);
  const password = watch("password");

  const submitForm = (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value instanceof FileList) {
        if (value.length > 0) {
          formData.append(key, value[0]);
        }
      } else {
        formData.append(key, value ?? "");
      }
    });

    onSubmit(formData);
  };

  useEffect(() => {
    const hasServerErrors =
      !!serverErrors && Object.keys(serverErrors).length > 0;

    if (hasServerErrors) {
      Object.entries(serverErrors).forEach(([field, message]) => {
        setError(field, { type: "server", message });
      });
    } else if (hadServerErrors.current) {
      clearErrors();
    }

    hadServerErrors.current = hasServerErrors;
  }, [serverErrors, setError, clearErrors]);

  const registerField = (name, options = {}) => {
    const { onChange, ...rest } = options;

    return register(name, {
      ...rest,
      onChange: (event) => {
        clearErrors(name);
        if (serverErrors?.[name]) {
          onClearServerError?.(name);
        }
        if (typeof onChange === "function") {
          onChange(event);
        }
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit(submitForm)}
      className="space-y-4 md:grid md:grid-cols-2 md:gap-6 p-6 bg-white rounded-2xl shadow-lg overflow-visible"
    >
      {/* Kolom Kiri */}
      <div className="space-y-4">
        <Input
          label="Nama Lengkap"
          placeholder="Nama Lengkap"
          {...registerField("fullname", {
            required: "Nama lengkap wajib diisi",
          })}
          error={errors.fullname?.message}
        />
        <Input
          label="Email"
          type="email"
          placeholder="contoh@gmail.com"
          {...registerField("email", {
            required: "Email wajib diisi",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Format email tidak valid",
            },
          })}
          error={errors.email?.message}
        />
        <Input
          label="Nomor HP"
          placeholder="08xxxxxxxxxx"
          {...registerField("phone_number", {
            required: "Nomor HP wajib diisi",
            pattern: {
              value: /^[0-9]{10,13}$/,
              message: "Nomor HP harus 10-13 digit angka",
            },
          })}
          error={errors.phone_number?.message}
        />
        <Input
          label="Nama Usaha"
          placeholder="Nama Usaha"
          {...registerField("company_name", {
            required: "Nama usaha wajib diisi",
          })}
          error={errors.company_name?.message}
        />
        <Input
          label="Nomor Izin Usaha"
          placeholder="Contoh: 98232137122"
          {...registerField("business_license_number", {
            required: "Nomor izin usaha wajib diisi",
          })}
          error={errors.business_license_number?.message}
        />
      </div>

      {/* Kolom Kanan */}
      <div className="space-y-4">
        <Input
          label="KTP"
          type="file"
          accept="image/jpeg,image/png,image/jpg,application/pdf"
          {...registerField("ktp", {
            required: "Foto KTP wajib diupload",
            validate: {
              acceptedFormats: (files) => {
                if (!files || files.length === 0) {
                  return "Foto KTP wajib diupload";
                }
                const file = files[0];
                if (!ACCEPTED_KTP_TYPES.includes(file.type)) {
                  return "Format file harus JPG, JPEG, PNG, atau PDF";
                }
                if (file.size > MAX_FILE_SIZE) {
                  return "Ukuran file maksimal 5MB";
                }
                return true;
              },
            },
          })}
          error={errors.ktp?.message}
        />
        <label
          htmlFor="office_address"
          className={`block font-semibold mb-2 text-sm transition-all duration-300 ${
            errors.office_address ? "text-red-600" : "text-primary"
          }`}
        >
          Isi Alamat
        </label>
        <textarea
          placeholder="Isi Alamat Usaha Anda"
          {...registerField("office_address", {
            required: "Alamat usaha wajib diisi",
          })}
          className={`w-full min-h-[140px] resize-none border rounded-lg text-sm text-[#1c1c1c] placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 px-3 py-2 ${
            errors.office_address
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-gray-300 hover:border-primary/50 focus:border-primary focus:ring-primary/20"
          }`}
        />

        {errors.office_address && (
          <p className="text-red-600 text-xs font-medium mt-1">
            {errors.office_address?.message}
          </p>
        )}
        <Input
          label="Password"
          type="password"
          placeholder="Password"
          {...registerField("password", {
            required: "Password wajib diisi",
            minLength: { value: 6, message: "Minimal 6 karakter" },
          })}
          error={errors.password?.message}
        />
        <Input
          label="Konfirmasi Password"
          type="password"
          placeholder="Konfirmasi Password"
          {...registerField("password_confirmation", {
            required: "Konfirmasi password wajib diisi",
            validate: (value) =>
              value === password || "Konfirmasi password tidak cocok",
          })}
          error={errors.password_confirmation?.message}
        />
      </div>

      {/* Tombol */}
      <div className="md:col-span-2 flex justify-end mt-4">
        <div className="w-full md:w-1/2 flex gap-4">
          <Button
            type="button"
            onClick={onCancel}
            className="!bg-white text-primary hover:!bg-primary hover:!text-primary- 
             border-2 border-primary w-1/2 py-3"
          >
            Kembali
          </Button>

          <Button type="submit" variant="primary" className="w-1/2 py-3">
            Daftar
          </Button>
        </div>
      </div>
    </form>
  );
};

export default RegisterPengelolaForm;
