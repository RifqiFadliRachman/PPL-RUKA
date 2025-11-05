import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import Input from "../../../Elements/Inputs/Input";
import Button from "../../../Elements/Buttons/Button";

const RegisterDriverForm = ({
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

  const password = watch("password");
  const hadServerErrors = useRef(false);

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

  return (
    <form
      onSubmit={handleSubmit(submitForm)}
      className="space-y-4 md:grid md:grid-cols-2 md:gap-6 p-6 bg-white rounded-2xl shadow-lg overflow-visible"
    >
      {/* Kolom kiri */}
      <div className="space-y-4">
        <Input
          label="Nama Lengkap"
          placeholder="Nama Lengkap"
          {...registerField("fullname", {
            required: "Isi nama terlebih dahulu",
          })}
          error={errors.fullname?.message}
        />
        <Input
          label="Email"
          type="email"
          placeholder="contoh@gmail.com"
          {...registerField("email", {
            required: "Isi email terlebih dahulu",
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
        <label
          htmlFor="address"
          className={`block font-semibold mb-2 text-sm transition-all duration-300 ${
            errors.address ? "text-red-600" : "text-primary"
          }`}
        >
          Alamat
        </label>
        <textarea
          placeholder="Isi Alamat Anda"
          {...registerField("address", { required: "Alamat wajib diisi" })}
          className={`w-full min-h-[140px] resize-none border rounded-lg text-sm text-[#1c1c1c] placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 px-3 py-2 ${
            errors.address
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-gray-300 hover:border-primary/50 focus:border-primary focus:ring-primary/20"
          }`}
        />
        {errors.address && (
          <p className="text-red-600 text-xs font-medium animate-slideDown">
            {errors.address?.message}
          </p>
        )}
        <Input
          label="Password"
          type="password"
          placeholder="Password"
          {...registerField("password", {
            required: "Isi password terlebih dahulu",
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

      {/* Kolom kanan */}
      <div className="space-y-4">
        <Input
          label="Kategori Kendaraan"
          placeholder="Contoh: SUV / MPV / Minibus"
          {...registerField("vehicle_category", {
            required: "Kategori kendaraan wajib diisi",
          })}
          error={errors.vehicle_category?.message}
        />
        <Input
          label="Model Kendaraan"
          placeholder="Contoh: Avanza / Xenia / Fortuner"
          {...registerField("vehicle_model", {
            required: "Model kendaraan wajib diisi",
          })}
          error={errors.vehicle_model?.message}
        />
        <Input
          label="Nomor Polisi"
          placeholder="Nomor Polisi"
          {...registerField("vehicle_registration_number", {
            required: "Nomor polisi wajib diisi",
          })}
          error={errors.vehicle_registration_number?.message}
        />
        <Input
          label="Jumlah Kursi"
          placeholder="4"
          type="number"
          min={1}
          {...registerField("number_of_seats", {
            required: "Jumlah kursi wajib diisi",
            min: {
              value: 1,
              message: "Jumlah kursi minimal 1",
            },
          })}
          error={errors.number_of_seats?.message}
        />
        <Input
          label="KTP"
          type="file"
          accept="image/*,application/pdf"
          {...registerField("ktp", { required: "Foto KTP wajib diupload" })}
          error={errors.ktp?.message}
        />
        <Input
          label="SIM"
          type="file"
          accept="image/*,application/pdf"
          {...registerField("sim", { required: "Foto SIM wajib diupload" })}
          error={errors.sim?.message}
        />
        <Input
          label="STNK"
          type="file"
          accept="image/*,application/pdf"
          {...registerField("stnk", { required: "Foto STNK wajib diupload" })}
          error={errors.stnk?.message}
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

export default RegisterDriverForm;
