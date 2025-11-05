import React, { useState, memo, useRef, useEffect, useCallback } from "react";
import { ChevronDown, ChevronUp, Check } from "lucide-react";

const SelectInput = memo(
  ({
    id,
    name,
    label,
    placeholder = "Select an option...",
    value,
    onChange,
    options = [],
    icon: Icon,
    error = null,
    required = false,
    disabled = false,
    loading = false,
    className = "",
    variant = "modern",
    ...props
  }) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const selectedOption = options.find((opt) => opt.value === value);
    const hasValue = Boolean(value && value !== "");

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target)
        ) {
          setIsOpen(false);
          setIsFocused(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleFocus = useCallback(() => {
      setIsFocused(true);
    }, []);

    const handleBlur = useCallback(() => {
      setIsFocused(false);
    }, []);

    const handleSelect = useCallback(
      (optionValue) => {
        const syntheticEvent = {
          target: {
            name: name || id,
            value: optionValue,
          },
        };
        onChange(syntheticEvent);
        setIsOpen(false);
        setIsFocused(false);
      },
      [onChange, name, id]
    );

    const handleToggle = useCallback(() => {
      if (!disabled && !loading) {
        setIsOpen(!isOpen);
        setIsFocused(!isOpen);
      }
    }, [disabled, loading, isOpen]);

    if (variant === "modern") {
      return (
        <div className={`${className}`}>
          {label && (
            <label
              htmlFor={id}
              className={`block text-sm font-semibold mb-2 transition-all duration-300 ${
                error
                  ? "text-red-600"
                  : isFocused || isOpen
                  ? "text-primary"
                  : "text-gray-700"
              }`}
            >
              {label}
              {required && <span className="text-red-500 ml-1">*</span>}
            </label>
          )}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={handleToggle}
              disabled={disabled || loading}
              aria-label={`Select ${label || "option"}`}
              aria-expanded={isOpen}
              aria-haspopup="listbox"
              autoComplete="off"
              className={`relative w-full px-4 py-3 bg-white rounded-lg focus:outline-none transition-all duration-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed text-left flex items-center gap-3 border ${
                error
                  ? "border-red-500 ring-2 ring-red-500/20"
                  : isOpen || isFocused
                  ? "border-primary ring-2 ring-primary/20 shadow-lg"
                  : "border-gray-300 hover:border-primary/50"
              } ${Icon ? "pl-12" : "pl-4"}`}
            >
              {Icon && (
                <span
                  className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                    error
                      ? "text-red-500"
                      : isOpen || isFocused
                      ? "text-primary"
                      : "text-gray-400"
                  }`}
                  aria-hidden="true"
                >
                  <Icon size={20} strokeWidth={2} />
                </span>
              )}

              <span
                className={`flex-1 truncate ${
                  hasValue ? "text-slate-800" : "text-gray-400"
                }`}
              >
                {selectedOption ? selectedOption.label : placeholder}
              </span>

              <span
                className={`flex-shrink-0 transition-transform duration-200 ${
                  error
                    ? "text-red-500"
                    : isOpen || isFocused
                    ? "text-primary"
                    : "text-gray-400"
                }`}
                aria-hidden="true"
              >
                {isOpen ? (
                  <ChevronUp className="h-4 w-4" strokeWidth={2} />
                ) : (
                  <ChevronDown className="h-4 w-4" strokeWidth={2} />
                )}
              </span>
            </button>

            {isOpen && (
              <div
                className="absolute z-50 w-full mt-1 bg-white rounded-xl shadow-lg border-0 ring-1 ring-gray-200 max-h-60 overflow-auto animate-slideDown"
                role="listbox"
                aria-label={label || "Options"}
              >
                <div className="py-2">
                  {options.map((option) => {
                    const isSelected = value === option.value;
                    const isEmpty = option.value === "";

                    if (isEmpty && !option.label) return null;

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleSelect(option.value)}
                        disabled={isEmpty && !hasValue}
                        role="option"
                        aria-selected={isSelected}
                        className={`w-full px-4 py-2.5 text-left text-sm transition-colors flex items-center justify-between gap-2 ${
                          isSelected
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-gray-700 hover:bg-primary/5 hover:text-primary"
                        } ${isEmpty ? "text-gray-400 italic" : ""} ${
                          isEmpty && !hasValue
                            ? "cursor-not-allowed opacity-50"
                            : ""
                        }`}
                      >
                        <span className="truncate">{option.label}</span>
                        {isSelected && (
                          <Check
                            className="h-4 w-4 flex-shrink-0 text-primary"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="mt-2 transition-all duration-300 ease-in-out animate-slideDown">
              <p className="text-red-600 text-xs font-medium" role="alert">
                {error}
              </p>
            </div>
          )}
        </div>
      );
    }


    return (
      <div
        className={`mb-4 transform transition duration-200 ease-in-out hover:translate-y-[-2px] ${className}`}
      >
        {label && (
          <label
            htmlFor={id}
            className={`block font-semibold mb-2 text-sm transition-all duration-300 ${
              error
                ? "text-red-600"
                : isFocused
                ? "text-primary transform scale-105 origin-left"
                : "text-slate-800"
            }`}
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          {Icon && (
            <span
              className={`absolute inset-y-0 left-4 flex items-center transition-colors duration-300 ${
                error
                  ? "text-red-500"
                  : isFocused
                  ? "text-primary"
                  : "text-gray-400"
              } z-10`}
              aria-hidden="true"
            >
              <Icon size={22} strokeWidth={2} />
            </span>
          )}

          <select
            id={id}
            name={name || id}
            value={value}
            onChange={onChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            required={required}
            disabled={disabled || loading}
            aria-label={label || "Select option"}
            autoComplete="off"
            className={`w-full border rounded-md text-sm text-slate-700 placeholder-gray-300 focus:outline-none transition-all duration-300 py-3.5 pr-10 appearance-none cursor-pointer bg-white hover:shadow-sm ${
              Icon ? "pl-12" : "pl-4"
            } ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                : isFocused
                ? "border-primary ring-2 ring-primary/20 shadow-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                : "border-primary/30 hover:border-primary/50"
            } ${
              disabled
                ? "opacity-50 cursor-not-allowed bg-gray-50 hover:shadow-none hover:border-gray-300 hover:bg-gray-50"
                : "hover:border-primary/50"
            }`}
            {...props}
          >
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.value === ""}
              >
                {option.label}
              </option>
            ))}
          </select>

          <span
            className={`absolute inset-y-0 right-4 flex items-center pointer-events-none transition-all duration-300 ${
              error
                ? "text-red-500"
                : isFocused
                ? "text-primary"
                : "text-gray-400"
            } ${isFocused ? "rotate-180" : ""}`}
            aria-hidden="true"
          >
            <ChevronDown size={20} strokeWidth={2} />
          </span>
        </div>

        {error && (
          <div className="mt-2 transition-all duration-300 ease-in-out animate-slideDown">
            <p className="text-red-600 text-xs font-medium" role="alert">
              {error}
            </p>
          </div>
        )}
      </div>
    );
  }
);

SelectInput.displayName = "SelectInput";

export default SelectInput;
