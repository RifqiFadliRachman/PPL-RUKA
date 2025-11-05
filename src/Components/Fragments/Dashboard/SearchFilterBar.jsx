import React from "react";
import { Search } from "lucide-react";

const SearchFilterBar = ({
  value = "",
  onChange = () => {},
  placeholder = "Cari berdasarkan nama...",

  filterLabel = "Status :",
  filterValue = "semua",
  onFilterChange = () => {},
  filterOptions = [
    { label: "Semua", value: "semua" },
    { label: "Published", value: "publish" },
    { label: "Draft", value: "draft" },
  ],

  sortLabel = "Urutkan :",
  sortValue = "",
  onSortChange = () => {},
  sortOptions = [
    { value: "", label: "Default" },
    { value: "price_asc", label: "Harga Termurah" },
    { value: "price_desc", label: "Harga Termahal" },
    { value: "duration_asc", label: "Durasi Tercepat" },
    { value: "duration_desc", label: "Durasi Terlama" },
  ],
}) => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-2 flex flex-col md:flex-row items-center gap-3">
      <div className="w-full md:flex-1 flex items-center gap-2">
        <div className="ml-2 text-gray-500">
          <Search size={16} />
        </div>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-0"
        />
      </div>
      <div className="w-full md:w-auto flex items-center justify-end gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-700">{filterLabel}</span>
          <select
            value={filterValue}
            onChange={(e) => onFilterChange(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm"
          >
            {filterOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-700">{sortLabel}</span>
          <select
            value={sortValue}
            onChange={(e) => onSortChange(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchFilterBar;
