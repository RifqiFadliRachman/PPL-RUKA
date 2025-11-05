import React, { useState, useEffect } from "react";
import Image from "./Image";

const ImageCarousel = ({
    images = [],
    interval = 5000,
    className = "",
    style = {},
    ...props
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (images.length <= 1) return;

        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex === images.length - 1 ? 0 : prevIndex + 1
            );
        }, interval);

        return () => clearInterval(timer);
    }, [images.length, interval]);

    if (images.length === 0) return null;

    return (
        <div
            className={`relative overflow-hidden ${className}`}
            style={style}
            {...props}
        >
            <div className="absolute inset-0 bg-blue-700/20" />

            {images.map((image, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100' : 'opacity-0'
                        }`}
                    style={{ zIndex: 1 }}
                >
                    <Image
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            console.error('Failed to load image:', image.src);
                            console.log('Image element:', e.target);
                        }}
                    />
                </div>
            ))}

            {/* Overlay */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundColor: '#3563E9',
                    opacity: 0.25,
                    zIndex: 2,
                    pointerEvents: 'none'
                }}
            />

            {/* Dots Indicator */}
            {images.length > 1 && (
                <div
                    className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2"
                    style={{ zIndex: 3 }}
                >
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                ? 'bg-white scale-125'
                                : 'bg-white/50 hover:bg-white/75'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ImageCarousel;
