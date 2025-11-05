import React from "react";
import { Search } from "lucide-react";
import Icon from "../../Elements/Media/Icon";

const SearchBar = ({
    value = "",
    onChange = () => { },
    placeholder = "Search",
    className = "",
    ...props
}) => {
    return (
        <div className={`relative ${className}`} {...props}>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="w-full pl-4 pr-16 py-4 bg-[#FFFEEC] rounded-full border-0 focus:ring-2 focus:ring-[#AEDDCD] focus:outline-none text-gray-900 placeholder-gray-500 shadow-lg"
            />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full transition-colors">
                <Icon icon={Search} size={16} className="text-gray-600" />
            </button>
        </div>
    );
};

export default SearchBar;




