import React from "react";
import { Loader2 } from "lucide-react";

const Button = ({
  type = "button",
  disabled = false,
  loading = false,
  children,
  icon: Icon,
  className = "",
  onClick,
  fullWidth = false,
  variant = "primary",
  size = "md",
  ...props
}) => {
  const baseClasses =
    "font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95";

  const variantClasses = {
    primary:
      "bg-primary hover:bg-primary-hover text-white focus:ring-primary shadow-md hover:shadow-xl",
    pink: "bg-pink-600 hover:bg-pink-hover-700 text-white focus:ring-pink shadow-md hover:shadow-xl",
    secondary:
      "bg-secondary hover:bg-secondary-hover text-white focus:ring-secondary shadow-md hover:shadow-xl",
    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary hover:border-primary-hover",
    ghost: "text-primary hover:text-primary-hover hover:bg-primary/10",
        black:
      "bg-black hover:bg-gray-800 text-white focus:ring-gray-900 shadow-md hover:shadow-xl",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2 text-sm",
    lg: "px-8 py-3 text-base",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <Loader2 size={18} className="animate-spin" />
      ) : (
        Icon && <Icon size={18} />
      )}
      <span>{children}</span>
    </button>
  );
};

export default Button;
