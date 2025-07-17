import * as React from "react";

import { cn } from "@repo/utils";

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

function Logo({ className, width = 200, height = 200, ...props }: LogoProps) {
  return (
    <svg
      className={cn("fill-white", className)}
      width={width}
      height={height}
      {...props}
      viewBox={"0 0 242 220"}
      xmlns={"http://www.w3.org/2000/svg"}
    >
    </svg>
  );
}

export { Logo };
