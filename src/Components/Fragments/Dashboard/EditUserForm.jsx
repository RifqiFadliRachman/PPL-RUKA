import React, { useState, useEffect } from "react";
import Input from "../../Elements/Inputs/Input";
import Button from "../../Elements/Buttons/Button";
import ModalConfirmation from "../Modal/ModalConfirmation";

const EditUserForm = ({ initialData, onCancel, onSubmit }) => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone_number: "",
    address: "",
    password: "",
    password_confirmation: "",
  });
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [pendingPayload, setPendingPayload] = useState(null);

  useEffect(() => {
    if (initialData) {
      setFormData({
        fullname: initialData.fullname || "",
        email: initialData.email || "",
        phone_number: initialData.phone_number || "",
        address: initialData.address || "",
        password: "",
        password_confirmation: "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    const payload = {
      fullname: formData.fullname,
      email: formData.email,
      phone_number: formData.phone_number,
      address: formData.address,
    };

    if (formData.password) {
      payload.password = formData.password;
      payload.password_confirmation = formData.password_confirmation;
    }

    setPendingPayload(payload);
    setIsConfirmOpen(true);
  };

  const handleConfirmSave = async () => {
    if (pendingPayload) {
      await onSubmit?.(pendingPayload);
    }
    setPendingPayload(null);
    setIsConfirmOpen(false);
  };

  const handleCloseConfirm = () => {
    setIsConfirmOpen(false);
    setPendingPayload(null);
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-4">
      <h3 className="text-base font-bold text-gray-900 mb-3">Edit Akun</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Nama Lengkap"
          name="fullname"
          value={formData.fullname}
          onChange={handleChange}
        />
        <Input
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <Input
          label="Nomor HP"
          name="phone_number"
          value={formData.phone_number}
          onChange={handleChange}
        />
        <Input
          label="Alamat"
          name="address"
          value={formData.address}
          onChange={handleChange}
        />
        <Input
          label="Password Baru (Opsional)"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
        />
        <Input
          label="Konfirmasi Password (Opsional)"
          name="password_confirmation"
          type="password"
          value={formData.password_confirmation}
          onChange={handleChange}
        />
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>
          Batal
        </Button>
        <Button onClick={handleSave}>Simpan</Button>
      </div>

      <ModalConfirmation
        isOpen={isConfirmOpen}
        onClose={handleCloseConfirm}
        onConfirm={handleConfirmSave}
        type="default"
        title="Konfirmasi Simpan"
        message="Anda yakin ingin menyimpan perubahan data pengguna?"
        confirmText="Ya, Simpan"
        cancelText="Batal"
      />
    </div>
  );
};

export default EditUserForm;
