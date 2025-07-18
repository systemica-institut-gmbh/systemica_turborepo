import * as React from "react";

function CircularProgress({
    percentage,
    width,
    color,
    thickness,
}: {
    percentage: number;
    width?: string;
    color?: string;
    thickness?: string;
}) {
    return (
        <div
            className={`relative inline-grid aspect-[1] w-[var(--w)] place-content-center text-sm font-bold text-slate-700 before:absolute before:inset-0 before:rounded-[50%] before:[background:radial-gradient(farthest-side,var(--c)_98%,_#0000)_top/var(--b)_var(--b)_no-repeat,_conic-gradient(var(--c)_calc(var(--p)_*_1%),_#0000_0)] before:[content:''] before:[mask:radial-gradient(farthest-side,_#0000_calc(99%-var(--b)),_#000_calc(100%_-_var(--b)))] after:absolute after:inset-[calc(50%_-_var(--b)/2)] after:rounded-[50%] after:[content:''] after:[transform:translateY(calc(50%_-_var(--w)))_rotate(calc(var(--p)))]`}
            style={
                {
                    "--p": percentage,
                    "--w": width || "64px",
                    "--c": color || "black",
                    "--b": thickness || "8px",
                } as React.CSSProperties
            }
        >
            {`${percentage} `}%
        </div>
    );
}

export { CircularProgress };
