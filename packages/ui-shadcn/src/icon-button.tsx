import * as React from "react";

import { LucideProps, icons } from "lucide-react";
import { cn } from "@repo/utils";

interface IconProps extends LucideProps {
  name: keyof typeof icons;
}

const Icon = ({ name, ...props }: IconProps) => {
  const LucideIcon = icons[name];

  return <LucideIcon {...props} />;
};

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  name: keyof typeof icons;
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, name, ...props }: IconButtonProps, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-200 hover:text-slate-600",
          className
        )}
        {...props}
      >
        <Icon name={name} size={16} />
      </button>
    );
  }
);

IconButton.displayName = "IconButton";

export { IconButton };
