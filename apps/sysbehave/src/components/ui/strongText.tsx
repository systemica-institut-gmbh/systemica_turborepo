import { ReactNode } from "react";

interface StrongTextProps {
    children: ReactNode;
    className?: string;
}

const StrongText = ({ children, className = "" }: StrongTextProps) => {
    return <p className={`font-bold ${className}`}>{children}</p>;
};

export default StrongText;
