"use client";

import * as React from "react";

import { CheckCircle } from "lucide-react";
import { cn } from "@repo/utils";

import { Separator } from "./separator";

const Stepper = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex space-x-[2px]", className)} {...props} />
));

Stepper.displayName = "Stepper";

interface StepperItemProps
  extends React.ComponentPropsWithoutRef<typeof Stepper> {
  active?: boolean;
  completed?: boolean;
  index: number;
}

const StepperItem = React.forwardRef<HTMLDivElement, StepperItemProps>(
  ({ className, active, completed, index, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "bg-background flex h-12 items-center justify-center gap-x-2 rounded-full border border-slate-200 px-4 text-slate-700",
        {
          "border-green-500 bg-green-500 text-white": completed,
        },
        className
      )}
      {...props}
    >
      {completed ? (
        <span>
          <CheckCircle size={26} />
        </span>
      ) : (
        <span
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full p-2",
            {
              "bg-green-500 text-white": active,
              "border border-slate-200": !active,
            }
          )}
        >
          {index}
        </span>
      )}
      {props.children}
    </div>
  )
);

StepperItem.displayName = "StepperItem";

const StepperSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ({ className, ...props }, ref) => (
    <Separator
      ref={ref}
      className={"m-0 ml-[2px] h-[1.5px] w-6 p-0"}
      orientation={"horizontal"}
      {...props}
    />
  )
);

StepperSeparator.displayName = "StepperSeparator";

export { Stepper, StepperItem, StepperSeparator };
