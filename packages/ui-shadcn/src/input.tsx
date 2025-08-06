import * as React from "react";

import { cn } from "@repo/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    startAdornment?: React.JSX.Element;
    endAdornment?: React.JSX.Element;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, startAdornment, endAdornment, ...props }, ref) => {
        const hasAdornment = Boolean(startAdornment) || Boolean(endAdornment);
        return (
            <>
                {hasAdornment ? (
                    <div
                        className={
                            "border-input ring-offset-background focus-within:ring-ring flex h-10 items-center justify-center gap-2 rounded-md border bg-transparent px-3 focus-within:ring-1 focus-within:ring-offset-2 data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50"
                        }
                        data-disabled={props.disabled}
                    >
                        {startAdornment && <div className={cn("text-muted-foreground")}>{startAdornment}</div>}
                        <input
                            type={type}
                            className={cn(
                                "placeholder:text-muted-foreground flex h-full w-full rounded-md border-none bg-transparent py-2 text-sm shadow-none outline-none file:bg-transparent file:text-sm file:font-medium focus-visible:border-none focus-visible:shadow-none focus-visible:outline-none",
                                className
                            )}
                            ref={ref}
                            {...props}
                        />
                        {endAdornment && <div className={cn("text-muted-foreground")}>{endAdornment}</div>}
                    </div>
                ) : (
                    <input
                        type={type}
                        className={cn(
                            "border-input ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex h-10 w-full rounded-md border bg-transparent px-4 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                            className
                        )}
                        ref={ref}
                        {...props}
                    />
                )}
            </>
        );
    }
);
Input.displayName = "Input";

export { Input };
