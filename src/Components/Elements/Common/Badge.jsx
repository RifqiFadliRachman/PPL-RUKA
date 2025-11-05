import React from "react";

const Badge = ({ children, variant = "warning", className = "" }) => {
  const variantClasses = {
    warning: "bg-[#FEB908] text-white",
    success: "bg-[#319F43] text-white",
    danger: "bg-[#E33629] text-white",
    default: "bg-gray-200 text-gray-700",
  };

  return (
    <span
      className={`
        inline-block px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

export default Badge;
