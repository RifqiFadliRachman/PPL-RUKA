import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Input = ({
  id,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  label,
  icon: Icon,
  error = null,
  required = false,
  disabled = false,
  autoComplete = "off",
  className = "",
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [fileName, setFileName] = useState("Tidak ada file yang dipilih");

  const isPasswordField = type === "password";
  const isFileField = type === "file";
  const inputType = isPasswordField && showPassword ? "text" : type;

  const baseClasses =
    "w-full h-[50px] border rounded-lg text-sm text-[#1c1c1c] placeholder-gray-400 focus:outline-none transition-all duration-300";
  const paddingClasses = Icon
    ? "pl-11 pr-4 py-3.5"
    : isPasswordField
    ? "pl-4 pr-11 py-3.5"
    : "px-4 py-3.5";
  const stateClasses = error
    ? "border-red-500 focus:border-red-500"
    : "border-gray-300 hover:border-primary/50";
  const disabledClasses = disabled
    ? "opacity-50 cursor-not-allowed bg-gray-50"
    : "bg-white";

  const iconColorClasses = error
    ? "text-red-500"
    : "group-focus-within:text-primary text-gray-400";

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFileName(file ? file.name : "Tidak ada file yang dipilih");
    if (onChange) onChange(e);
  };

  return (
    <div className={`mb-4 group ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className={`block font-semibold mb-2 text-sm transition-all duration-300 ${
            error
              ? "text-red-600"
              : "group-focus-within:text-primary group-focus-within:scale-105 origin-left text-primary"
          }`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {!isFileField ? (
        <div
          className={`relative transition-all duration-300 ${
            error
              ? "focus-within:ring-2 focus-within:ring-red-500/20"
              : "focus-within:ring-2 focus-within:ring-primary/20 focus-within:shadow-lg"
          } rounded-lg`}
        >
          {Icon && (
            <span
              className={`absolute left-3 top-1/2 -translate-y-1/2 transition-all duration-300 ${iconColorClasses}`}
            >
              <Icon size={20} strokeWidth={2} />
            </span>
          )}

          <input
            id={id}
            name={name || id}
            type={inputType}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
            disabled={disabled}
            autoComplete={autoComplete}
            className={`${baseClasses} ${paddingClasses} ${stateClasses} ${disabledClasses}`}
            {...props}
          />

          {isPasswordField && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={`absolute right-3 top-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-110 active:scale-95 ${
                disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
              } ${iconColorClasses}`}
              disabled={disabled}
            >
              {showPassword ? (
                <Eye size={20} strokeWidth={2} />
              ) : (
                <EyeOff size={20} strokeWidth={2} />
              )}
            </button>
          )}
        </div>
      ) : (
        <div
          className={`flex items-center border rounded-lg px-0 py-0 h-[50px] ${stateClasses} ${disabledClasses} ${
            error
              ? "focus-within:ring-2 focus-within:ring-red-500/20"
              : "focus-within:ring-2 focus-within:ring-primary/20 focus-within:shadow-lg"
          }`}
        >
          <label
            className={`flex items-center w-full cursor-pointer ${
              disabled ? "cursor-not-allowed opacity-50" : "hover:bg-gray-50"
            }`}
          >
            <div className="px-4 py-3 text-sm font-medium border-r border-gray-300 shrink-0 leading-none">
              Pilih File
            </div>
            <span className="px-3 text-sm text-gray-500 truncate flex-1 leading-none">
              {fileName}
            </span>
            <input
              type="file"
              className="hidden"
              name={name || id}
              onChange={(e) => {
                handleFileChange(e);
                if (props.onChange) props.onChange(e);
              }}
              ref={props.ref}
              disabled={disabled}
            />
          </label>
        </div>
      )}

      {error && (
        <div className="mt-2 animate-slideDown">
          <p className="text-red-600 text-xs font-medium">{error}</p>
        </div>
      )}
    </div>
  );
};

export default Input;
