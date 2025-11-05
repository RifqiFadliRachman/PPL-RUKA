import React from "react";

const StatCard = ({
  title,
  value,
  icon: Icon,
  iconColor = "text-black-600",
  valueColor = "text-black-900",
}) => {
  return (
    <div className="rounded-xl border border-black bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-gray-600 mb-1">{title}</p>
          <p className={`text-2xl font-bold ${valueColor}`}>{value}</p>
        </div>
        {Icon && (
          <div
            className={`${iconColor} flex h-10 w-10 items-center justify-center rounded-full`}
          >
            <Icon size={40} strokeWidth={1.5} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
