import React, { useState, useEffect } from "react";

const DynamicText = ({
    words = [],
    interval = 3000,
    className = "",
    style = {},
    ...props
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (words.length <= 1) return;

        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex === words.length - 1 ? 0 : prevIndex + 1
            );
        }, interval);

        return () => clearInterval(timer);
    }, [words.length, interval]);

    if (words.length === 0) return null;

    return (
        <span
            className={`transition-all duration-500 ${className}`}
            style={style}
            {...props}
        >
            {words[currentIndex]}
        </span>
    );
};

export default DynamicText;







