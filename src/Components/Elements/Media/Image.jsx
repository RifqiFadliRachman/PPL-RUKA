import React from "react";

const Image = ({
    src,
    alt,
    className = "",
    style = {},
    ...props
}) => {
    return (
        <img
            src={src}
            alt={alt}
            className={className}
            style={style}
            {...props}
        />
    );
};

export default Image;










