import React from "react";

const Section = ({
    children,
    className = "",
    style = {},
    id,
    role,
    onClick,
    onMouseEnter,
    onMouseLeave,
    onKeyDown,
}) => {
    return (
        <section
            className={className}
            style={style}
            id={id}
            role={role}
            onClick={onClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onKeyDown={onKeyDown}
        >
            {children}
        </section>
    );
};

export default Section;
