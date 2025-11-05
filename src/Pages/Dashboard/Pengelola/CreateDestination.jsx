import React, { useRef, useState, useEffect } from "react";
import { Package, Map, LogOut } from "lucide-react";
import DashboardLayout from "../../../Components/Layouts/DashboardLayout";
import ProfileDropdown from "../../../Components/Fragments/Common/ProfileDropdown";
import { useAuth } from "../../../Hooks/Auth/useAuth";
import { useCreateDestination } from "../../../Hooks/Destination/useCreateDestination";
import ModalSuccessDestination from "../../../Components/Fragments/Modal/ModalSuccessDestination";
import ModalIncompleteData from "../../../Components/Fragments/Modal/ModalIncompleteData";
import { useNavigate } from "react-router";
import { errorHandler } from "../../../Utils/errorHandler";
import {
  validateDestinationForm,
  prepareDestinationData,
} from "../../../Utils/destinationUtils";
import { uploadDestinationImage } from "../../../Services/Destination/DestinationService";

const DayCheckbox = ({ label, checked, onChange }) => (
  <label className="inline-flex items-center gap-2 text-xs text-gray-700">
    <input type="checkbox" checked={checked} onChange={onChange} />
    {label}
  </label>
);

const CreateDestination = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { addDestination, loading: isSubmitting } = useCreateDestination();

  const [form, setForm] = useState({
    name: "",
    address: "",
    opening_time: "",
    closing_time: "",
    ticket_price: "",
    estimated_duration: "",
    latitude: "",
    longitude: "",
    days: {
      minggu: false,
      senin: false,
      selasa: false,
      rabu: false,
      kamis: false,
      jumat: false,
      sabtu: false,
    },
    description: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const fileInputRef = useRef(null);

  const [showSuccess, setShowSuccess] = useState(false);
  const [showIncomplete, setShowIncomplete] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumericChange = (e) => {
    const { name, value } = e.target;
    const numericValue = value.replace(/[^0-9]/g, "");
    setForm((prev) => ({ ...prev, [name]: numericValue }));
  };

  const toggleDay = (key) => {
    setForm((prev) => ({
      ...prev,
      days: { ...prev.days, [key]: !prev.days[key] },
    }));
  };

  const openFileDialog = () => fileInputRef.current?.click();

  const onFileSelected = (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/jpg",
        "image/gif",
      ];
      if (!allowedTypes.includes(file.type)) {
        alert(
          "File tidak valid! Hanya file gambar (JPG, PNG, GIF) yang diizinkan."
        );
        e.target.value = null;
        return;
      }
      setImage(file);
      if (preview) {
        URL.revokeObjectURL(preview);
      }
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    if (!validateDestinationForm(form)) {
      setShowIncomplete(true);
      return;
    }
    try {
      const destinationData = prepareDestinationData(form);
      const result = await addDestination(destinationData);
      if (result.success && image) {
        const newDestinationId = result.data.destination.id;
        await uploadDestinationImage(newDestinationId, image);
      }
      if (result.success) {
        setShowSuccess(true);
      } else {
        errorHandler(new Error(result.error || "Gagal membuat destinasi"));
      }
    } catch (error) {
      errorHandler(error);
    }
  };

  const handleLogout = () => {
    window.location.href = "/logout";
  };

  const handleSelectAllDays = (e) => {
    const isChecked = e.target.checked;
    const newDaysState = Object.keys(form.days).reduce((acc, day) => {
      acc[day] = isChecked;
      return acc;
    }, {});
    setForm((prev) => ({
      ...prev,
      days: newDaysState,
    }));
  };

  const areAllDaysSelected = Object.values(form.days).every(
    (day) => day === true
  );

  return (
    <DashboardLayout
      menuItems={[
        { path: "/DashboardPengelola", label: "Paket Wisata", icon: Package },
        {
          path: "/DashboardPengelola/destinations",
          label: "Destinasi",
          icon: Map,
        },
        { label: "Log Out", icon: LogOut, onClick: handleLogout },
      ]}
      onLogout={handleLogout}
    >
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-4 sm:mb-6 flex items-center justify-between gap-2">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 pl-12 lg:pl-0">
            Membuat Destinasi
          </h1>
          {user && (
            <ProfileDropdown
              user={user}
              showDashboard={true}
              onLogout={handleLogout}
            />
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-6xl">
          <div className="lg:col-span-1">
            <div className="rounded-xl border border-gray-200 p-3">
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Gambar Utama
              </label>
              <div
                className="h-[220px] rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden cursor-pointer hover:border-blue-500 transition-colors"
                onClick={openFileDialog}
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="text-center text-gray-500">
                    <Map size={32} className="mx-auto mb-2" />
                    <span className="text-sm">Klik untuk upload gambar</span>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/jpg,image/gif"
                  className="hidden"
                  onChange={onFileSelected}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-xl border border-gray-200 p-4">
              <div className="text-sm font-semibold text-gray-800 mb-3">
                Informasi Destinasi
              </div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Nama
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#556fb5]/30"
              />
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Alamat
              </label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#556fb5]/30"
              />
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Waktu buka
                  </label>
                  <select
                    name="opening_time"
                    value={form.opening_time}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs"
                  >
                    <option value="">Pilih Waktu</option>
                    {["07:00", "08:00", "09:00", "10:00"].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Waktu tutup
                  </label>
                  <select
                    name="closing_time"
                    value={form.closing_time}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs"
                  >
                    <option value="">Pilih Waktu</option>
                    {["17:00", "18:00", "19:00", "20:00"].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mb-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-semibold text-gray-700">
                    Hari Buka
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={areAllDaysSelected}
                      onChange={handleSelectAllDays}
                    />
                    Pilih Semua
                  </label>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-gray-700">
                  <DayCheckbox
                    label="Minggu"
                    checked={form.days.minggu}
                    onChange={() => toggleDay("minggu")}
                  />
                  <DayCheckbox
                    label="Senin"
                    checked={form.days.senin}
                    onChange={() => toggleDay("senin")}
                  />
                  <DayCheckbox
                    label="Selasa"
                    checked={form.days.selasa}
                    onChange={() => toggleDay("selasa")}
                  />
                  <DayCheckbox
                    label="Rabu"
                    checked={form.days.rabu}
                    onChange={() => toggleDay("rabu")}
                  />
                  <DayCheckbox
                    label="Kamis"
                    checked={form.days.kamis}
                    onChange={() => toggleDay("kamis")}
                  />
                  <DayCheckbox
                    label="Jumat"
                    checked={form.days.jumat}
                    onChange={() => toggleDay("jumat")}
                  />
                  <DayCheckbox
                    label="Sabtu"
                    checked={form.days.sabtu}
                    onChange={() => toggleDay("sabtu")}
                  />
                </div>
              </div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Harga Tiket
              </label>
              <input
                name="ticket_price"
                value={form.ticket_price}
                onChange={handleNumericChange}
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#556fb5]/30"
                placeholder="Hanya angka, contoh: 50000"
              />
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Estimasi Durasi (menit)
              </label>
              <input
                name="estimated_duration"
                value={form.estimated_duration}
                onChange={handleNumericChange}
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#556fb5]/30"
                placeholder="Hanya angka, contoh: 120"
              />
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Latitude
              </label>
              <input
                name="latitude"
                value={form.latitude}
                onChange={handleChange}
                className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#556fb5]/30"
              />
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Longitude
              </label>
              <input
                name="longitude"
                value={form.longitude}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#556fb5]/30"
              />
            </div>
          </div>
        </div>

        <div className="max-w-6xl mt-5">
          <div className="text-sm font-semibold text-gray-800 mb-2">
            Deskripsi
          </div>
          <div className="rounded-xl border border-gray-200 overflow-hidden">
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={10}
              className="w-full p-4 outline-none resize-y min-h-[220px]"
              placeholder="Tulis deskripsi..."
            />
          </div>
          <div className="flex items-center justify-end gap-2 mt-3">
            <button
              onClick={() => navigate("/DashboardPengelola/destinations")}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              disabled={isSubmitting}
            >
              Batal
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-lg bg-[#556fb5] text-white hover:bg-[#4659a0] disabled:opacity-50"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </div>
      </div>
      <ModalSuccessDestination
        isOpen={showSuccess}
        onClose={() => {
          setShowSuccess(false);
          navigate("/DashboardPengelola/destinations");
        }}
      />
      <ModalIncompleteData
        isOpen={showIncomplete}
        onClose={() => setShowIncomplete(false)}
      />
    </DashboardLayout>
  );
};

export default CreateDestination;
