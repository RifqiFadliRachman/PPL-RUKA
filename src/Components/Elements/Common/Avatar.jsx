import React from "react";

const Avatar = ({ name, email, size = "md" }) => {
  const initials = (name || " ")
    .split(" ")
    .map((word) => word[0] || "")
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
  };

  return (
    <div className="flex items-center gap-3">
      <div
        className={`
          ${sizeClasses[size]}
          rounded-full bg-gray-200 flex items-center justify-center
          font-semibold text-gray-700
        `}
      >
        {initials}
      </div>
      <div className="flex flex-col">
        <span className="font-semibold text-gray-900 text-sm">
          {name || "No Name"}
        </span>
        <span className="text-xs text-gray-500">{email}</span>
      </div>
    </div>
  );
};

export default Avatar;
