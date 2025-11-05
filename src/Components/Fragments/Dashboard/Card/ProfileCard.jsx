import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  Building,
} from "lucide-react";
import Badge from "../../../Elements/Common/Badge";

const ProfileCard = ({
  name,
  role,
  status,
  email,
  phone,
  address,
  totalCourses,
  companyName,
  officeAddress,
  createdAt,
}) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
      {/* Avatar & Basic Info */}
      <div className="flex flex-col items-center mb-4">
        <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-3 border-4 border-gray-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>

        <h2 className="text-lg font-bold text-gray-900 mb-2 text-center">
          {name || "-"}
        </h2>

        <div className="flex flex-wrap justify-center gap-2 mb-3">
          <Badge
            variant="outline"
            className="!text-gray-700 !border-gray-300 !text-xs !py-0.5 !px-2"
          >
            {role?.name || "-"}
          </Badge>
          <Badge
            variant={
              status === "approved"
                ? "success"
                : status === "rejected"
                ? "danger"
                : "warning"
            }
            className="!text-xs !py-0.5 !px-2"
          >
            {status === "approved"
              ? "Terverifikasi"
              : status === "rejected"
              ? "Ditolak"
              : "Menunggu Verifikasi"}
          </Badge>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-3 border-t border-gray-200 pt-4">
        {/* Jika role = Driver */}
        {role?.name === "Driver" && (
          <>
            <InfoRow icon={<Mail size={16} />} label="Email" value={email} />
            <InfoRow icon={<Phone size={16} />} label="Telepon" value={phone} />
            <InfoRow
              icon={<MapPin size={16} />}
              label="Alamat"
              value={address}
            />
            <InfoRow
              icon={<GraduationCap size={16} />}
              label="Jumlah Kursi"
              value={`${totalCourses || 0} Kursi`}
            />
            <InfoRow
              icon={<Calendar size={16} />}
              label="Tanggal Daftar"
              value={
                createdAt
                  ? new Date(createdAt).toLocaleDateString("id-ID", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })
                  : "-"
              }
            />
          </>
        )}

        {/* Jika role = Pengelola */}
        {role?.name === "Pengelola Wisata" && (
          <>
            <InfoRow icon={<Mail size={16} />} label="Email" value={email} />
            <InfoRow icon={<Phone size={16} />} label="Telepon" value={phone} />
            <InfoRow
              icon={<MapPin size={16} />}
              label="Alamat Usaha"
              value={officeAddress}
            />
            <InfoRow
              icon={<Building size={16} />}
              label="Nama Usaha"
              value={companyName}
            />
            <InfoRow
              icon={<Calendar size={16} />}
              label="Tanggal Bergabung"
              value={
                createdAt
                  ? new Date(createdAt).toLocaleDateString("id-ID", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })
                  : "-"
              }
            />
          </>
        )}

        {/* Jika role = Wisatawan */}
        {role?.name === "Wisatawan" && (
          <>
            <InfoRow icon={<Mail size={16} />} label="Email" value={email} />
            <InfoRow icon={<Phone size={16} />} label="Telepon" value={phone} />
            <InfoRow
              icon={<Calendar size={16} />}
              label="Tanggal Daftar"
              value={
                createdAt
                  ? new Date(createdAt).toLocaleDateString("id-ID", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })
                  : "-"
              }
            />
          </>
        )}
      </div>
    </div>
  );
};

const InfoRow = ({ icon, label, value }) => {
  return (
    <div className="flex items-start gap-2">
      <div className="text-gray-400 mt-0.5">{icon}</div>
      <div className="flex-1">
        <p className="text-xs text-gray-500 mb-0.5">{label}</p>
        <p className="text-xs font-medium text-gray-900 break-words">
          {value || "-"}
        </p>
      </div>
    </div>
  );
};

export default ProfileCard;
