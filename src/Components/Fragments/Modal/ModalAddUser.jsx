import React from "react";
import { useForm } from "react-hook-form";
import Input from "../../Elements/Inputs/Input";
import SelectInput from "../../Elements/Inputs/SelectInput";
import Button from "../../Elements/Buttons/Button";
import { X } from "lucide-react";

const ModalAddUser = ({
  isOpen,
  onClose,
  onSubmit,
  loading,
  serverErrors = null,
}) => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  React.useEffect(() => {
    if (!isOpen) {
      return;
    }

    clearErrors();

    if (serverErrors) {
      if (serverErrors.email) {
        setError("email", {
          type: "server",
          message: serverErrors.email,
        });
      }

      if (serverErrors.phone_number) {
        setError("phone_number", {
          type: "server",
          message: serverErrors.phone_number,
        });
      }
    }
  }, [isOpen, serverErrors, setError, clearErrors]);

  const roleOptions = [
    { value: "Wisatawan", label: "Wisatawan" },
    { value: "Driver", label: "Driver" },
    { value: "Pengelola Wisata", label: "Pengelola Wisata" },
  ];

  const submitForm = (data) => {
    onSubmit(data);
  };

  const handleClose = () => {
    reset();
    clearErrors();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center animate-fadeIn">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 transform transition-all animate-slideUp">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">
            Tambah Pengguna Baru
          </h2>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <form
          onSubmit={handleSubmit(submitForm)}
          className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {/* Kolom kiri */}
          <div>
            {/* Nama Lengkap */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Lengkap
              </label>
              <Input
                type="text"
                placeholder="Nama Lengkap"
                disabled={loading}
                {...register("fullname", { required: "Nama wajib diisi" })}
                error={errors.fullname?.message}
                className="!mb-0"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">
                Email
              </label>
              <Input
                type="email"
                placeholder="contoh@gmail.com"
                disabled={loading}
                {...register("email", { required: "Email wajib diisi" })}
                error={errors.email?.message}
                className="!mb-0"
              />
            </div>

            {/* Nomor HP */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">
                Nomor HP
              </label>
              <Input
                type="text"
                placeholder="08xxxxxxxxxx"
                disabled={loading}
                {...register("phone_number", {
                  required: "Nomor HP wajib diisi",
                })}
                error={errors.phone_number?.message}
                className="!mb-0"
              />
            </div>

            {/* Alamat */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">
                Alamat
              </label>
              <Input
                type="text"
                placeholder="Alamat"
                disabled={loading}
                {...register("address", { required: "Alamat wajib diisi" })}
                error={errors.address?.message}
                className="!mb-0"
              />
            </div>
          </div>

          {/* Kolom Kanan */}
          <div>
            <>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Peran
              </label>
              <SelectInput
                options={roleOptions}
                disabled={loading}
                {...register("role_name", { required: "Peran wajib dipilih" })}
                onChange={(e) => {
                  const event = {
                    target: { name: "role_name", value: e.target.value },
                  };
                  register("role_name").onChange(event);
                }}
                value={watch("role_name")}
              />
              {errors.role_name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.role_name.message}
                </p>
              )}
            </>

            {/* Password */}
            <>
              <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">
                Password
              </label>
              <Input
                type="password"
                placeholder="Password"
                disabled={loading}
                {...register("password", {
                  required: "Password wajib diisi",
                  minLength: {
                    value: 8,
                    message: "Minimal 8 karakter",
                  },
                })}
                error={errors.password?.message}
                className="!mb-0"
              />
            </>

            {/* Konfirmasi Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">
                Konfirmasi Password
              </label>
              <Input
                type="password"
                placeholder="Konfirmasi Password"
                disabled={loading}
                {...register("password_confirmation", {
                  required: "Konfirmasi password wajib diisi",
                  validate: (value) =>
                    value === password || "Password tidak cocok",
                })}
                error={errors.password_confirmation?.message}
                className="!mb-0"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 pt-4 border-t border-gray-200 md:col-span-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1 !bg-gray-100 !text-gray-700 hover:!bg-gray-200 !border-0"
              disabled={loading}
            >
              Batal
            </Button>

            <Button
              type="submit"
              className="flex-1 !bg-[#4F6AC7] hover:!bg-[#3d5391]"
              loading={loading}
              disabled={loading}
            >
              {loading ? "Menambahkan..." : "Tambah"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalAddUser;
