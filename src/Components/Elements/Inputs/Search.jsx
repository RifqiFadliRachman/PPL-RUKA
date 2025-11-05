import React, { memo, useState, useCallback, useEffect } from "react";
import { Search as SearchIcon, X } from "lucide-react";

const Search = memo(
  ({
    onSearch,
    initialValue = "",
    loading = false,
    placeholder = "Search...",
    label = "Search",
    className = "",
    id = "search-input",
    disabled = false,
  }) => {
    const [searchTerm, setSearchTerm] = useState(initialValue);

    useEffect(() => {
      setSearchTerm(initialValue);
    }, [initialValue]);

    const handleSubmit = useCallback(
      (e) => {
        e.preventDefault();
        onSearch(searchTerm.trim());
      },
      [onSearch, searchTerm]
    );

    const handleClear = useCallback(() => {
      setSearchTerm("");
      onSearch("");
    }, [onSearch]);

    const handleKeyPress = useCallback(
      (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          onSearch(searchTerm.trim());
        }
      },
      [onSearch, searchTerm]
    );

    return (
      <div className={`w-full ${className}`}>
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          {label}
        </label>
        <form onSubmit={handleSubmit} className="w-full">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id={id}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={placeholder}
              disabled={loading || disabled}
              className="block w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:border-primary/50"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={handleClear}
                disabled={loading || disabled}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 disabled:opacity-50 transition-colors duration-200"
                aria-label="Clear search"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </form>
      </div>
    );
  }
);

Search.displayName = "Search";

export default Search;
