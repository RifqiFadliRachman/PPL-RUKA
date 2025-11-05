import React from "react";

const VehicleInfoCard = ({ type, brand, plateNumber }) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
      <h3 className="text-base font-bold text-gray-900 mb-3">
        Informasi Kendaraan
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <VehicleInfoItem label="Jenis Mobil" value={type} />
        <VehicleInfoItem label="Merk Mobil" value={brand} />
        <VehicleInfoItem label="Nomor Polisi" value={plateNumber} />
      </div>
    </div>
  );
};

const VehicleInfoItem = ({ label, value }) => {
  return (
    <div className="bg-blue-50 rounded-lg p-3">
      <p className="text-xs text-gray-600 mb-1">{label}</p>
      <p className="text-sm font-semibold text-gray-900">{value || "-"}</p>
    </div>
  );
};

export default VehicleInfoCard;
