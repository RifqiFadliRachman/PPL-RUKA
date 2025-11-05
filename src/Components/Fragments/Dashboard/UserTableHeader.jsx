import React from "react";
import Search from "../../Elements/Inputs/Search";
import SelectInput from "../../Elements/Inputs/SelectInput";
import Button from "../../Elements/Buttons/Button";
import { UserPlus } from "lucide-react";

const UserTableHeader = ({
  searchValue,
  onSearch,
  roleFilter,
  onRoleFilterChange,
  statusFilter,
  onStatusFilterChange,
  onAddUser,
}) => {
  const roleFilterOptions = [
    { value: "all", label: "Semua Role" },
    { value: "Wisatawan", label: "Wisatawan" },
    { value: "Driver", label: "Driver" },
    { value: "Pengelola Wisata", label: "Pengelola Wisata" },
    { value: "Customer Service", label: "Customer Service" },
  ];

  const statusFilterOptions = [
    { value: "all", label: "Semua Status" },
    { value: "pending", label: "Menunggu Verifikasi" },
    { value: "approved", label: "Terverifikasi" },
    { value: "rejected", label: "Ditolak" },
  ];

  return (
    <div className="rounded-2xl border border-black bg-white p-4 sm:p-4 shadow-sm">
      <div className="flex flex-col items-center gap-3 sm:gap-4 lg:flex-row">
        <div className="flex-1 w-full">
          <Search
            id="user-search"
            placeholder="Cari berdasarkan nama, email, atau telepon..."
            initialValue={searchValue}
            onSearch={onSearch}
            label=""
            className="mb-0"
            inputClassName="rounded-full"
          />
        </div>
        <div className="flex items-center gap-2 sm:gap-3 w-full lg:w-auto">
          <label className="text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
            Role:
          </label>
          <div className="flex-1 sm:flex-none sm:w-48">
            <SelectInput
              id="role-filter"
              value={roleFilter}
              onChange={(e) => onRoleFilterChange(e.target.value)}
              options={roleFilterOptions}
              variant="modern"
              className="mb-0"
              buttonClassName="rounded-full"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 w-full lg:w-auto">
          <label className="text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
            Status:
          </label>
          <div className="flex-1 sm:flex-none sm:w-48">
            <SelectInput
              id="status-filter"
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
              options={statusFilterOptions}
              variant="modern"
              className="mb-0"
              buttonClassName="rounded-full"
            />
          </div>
        </div>
        <Button
          variant="black"
          size="lg"
          icon={UserPlus}
          onClick={onAddUser}
          className="whitespace-nowrap w-full lg:w-auto text-sm sm:text-base !rounded-lg"
        >
          Tambah Pengguna
        </Button>
      </div>
    </div>
  );
};

export default UserTableHeader;
