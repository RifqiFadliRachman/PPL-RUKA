import React from "react";
import Avatar from "../../Elements/Common/Avatar";
import Badge from "../../Elements/Common/Badge";

const UserTableRow = ({ user, onViewDetail }) => {
  const STATUS_MAP = {
    approved: {
      label: "Terverifikasi",
      variant: "success",
    },
    pending: {
      label: "Menunggu Verifikasi",
      variant: "warning",
    },
    rejected: {
      label: "Ditolak",
      variant: "danger",
    },
  };

  const normalizeStatusKey = (status) => {
    if (!status) return null;
    const normalized = status.toString().trim().toLowerCase();

    if (["approve", "approved", "verified", "terverifikasi"].includes(normalized)) {
      return "approved";
    }

    if (
      [
        "pending",
        "menunggu verifikasi",
        "menunggu_verifikasi",
        "waiting",
      ].includes(normalized)
    ) {
      return "pending";
    }

    if (["reject", "rejected", "ditolak"].includes(normalized)) {
      return "rejected";
    }

    return normalized;
  };

  const getStatusLabel = (status) => {
    const key = normalizeStatusKey(status);
    return STATUS_MAP[key]?.label || "-";
  };

  const getStatusVariant = (status) => {
    const key = normalizeStatusKey(status);
    return STATUS_MAP[key]?.variant || "default";
  };

  const getVerificationStatus = (user) => {
    if (user.role?.name === "Driver") {
      return user.driver_detail?.verification_status;
    }
    if (user.role?.name === "Pengelola Wisata") {
      return user.tour_manager_detail?.verification_status;
    }
    return null;
  };

  const status = getVerificationStatus(user);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 w-2/5">
        <Avatar
          name={user.fullname || "-"}
          email={user.email || "-"}
          size="md"
        />
      </td>
      <td className="px-6 py-4 text-sm text-gray-700 w-1/6">
        {user.role?.name || "-"}
      </td>
      <td className="px-6 py-4 w-1/6">
        <Badge variant={getStatusVariant(status)}>
          {getStatusLabel(status)}
        </Badge>
      </td>
      <td className="px-6 py-4 text-sm text-gray-700 w-1/6">
        {formatDate(user.created_at) || "-"}
      </td>
      <td className="px-6 py-4 w-1/6">
        <button
          onClick={() => onViewDetail(user.id)}
          className="rounded-lg bg-[#E8E8E8] px-6 py-2 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-300 whitespace-nowrap"
        >
          Lihat Detail
        </button>
      </td>
    </tr>
  );
};

export default UserTableRow;
