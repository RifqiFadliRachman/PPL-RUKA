import React from "react";
import { ChevronDown } from "lucide-react";
import Icon from "../../Elements/Media/Icon";

const SortSelect = ({
  value = "",
  onChange = () => {},
  className = "",
  ...props
}) => {
  const sortOptions = [
    { value: "", label: "Urutkan Sesuai" },
    { value: "price_asc", label: "Harga Termurah" },
    { value: "price_desc", label: "Harga Termahal" },
    { value: "duration_asc", label: "Durasi Tercepat" },
    { value: "duration_desc", label: "Durasi Terlama" },
  ];

  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={onChange}
        className="w-full pl-4 pr-12 py-4 bg-[#FFFEEC] rounded-full border-0 focus:ring-2 focus:ring-[#AEDDCD] focus:outline-none text-gray-900 shadow-lg appearance-none"
        {...props}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full pointer-events-none">
        <Icon icon={ChevronDown} size={16} className="text-gray-600" />
      </div>
    </div>
  );
};

export default SortSelect;
