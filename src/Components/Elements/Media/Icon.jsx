import React from "react";

const Icon = ({
    icon: IconComponent,
    size = 24,
    className = "",
    style = {},
    ...props
}) => {
    if (!IconComponent) return null;

    return (
        <IconComponent
            size={size}
            className={className}
            style={style}
            {...props}
        />
    );
};

export default Icon;

