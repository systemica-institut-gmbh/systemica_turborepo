import * as React from "react";

import { Loader2, LucideProps } from "lucide-react";
import { cn } from "@repo/utils";

interface Props extends LucideProps {
  className?: string;
}

function LoadingSpinner({ className, ...rest }: Props) {
  return (
    <Loader2
      className={cn("text-primary/60 animate-spin", className)}
      {...rest}
    />
  );
}

export { LoadingSpinner };
