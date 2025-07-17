import * as React from "react";

import { cn } from "@repo/utils";

interface LogoWithTextProps {
  className?: string;
  width?: number;
  height?: number;
}

function LogoWithText({
  className,
  width = 1049,
  height = 273,
}: LogoWithTextProps) {
  return (
    <svg
      className={cn("fill-white", className)}
      width={width}
      height={height}
      viewBox={"0 0 1049 273"}
      xmlns={"http://www.w3.org/2000/svg"}
    >
      
    </svg>
  );
}

export { LogoWithText };
