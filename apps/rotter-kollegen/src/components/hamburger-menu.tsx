import React from "react";

interface HamburgerIconProps {
    className?: string;
}

const HamburgerIcon = ({ className = "" }: HamburgerIconProps) => (
    <svg
        className={className}
        width={"24"}
        height={"24"}
        viewBox={"0 0 22 16"}
        fill={"none"}
        xmlns={"http://www.w3.org/2000/svg"}
    >
        <path
            d={"M21 1H1"}
            stroke={"currentColor"}
            strokeWidth={"1.5"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
        ></path>
        <path
            d={"M21 8H1"}
            stroke={"currentColor"}
            strokeWidth={"1.5"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
        ></path>
        <path
            d={"M21 15L5 15"}
            stroke={"currentColor"}
            strokeWidth={"1.5"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
        ></path>
    </svg>
);

export default HamburgerIcon;
