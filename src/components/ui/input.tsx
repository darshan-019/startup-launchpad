import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
         "flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/30",
        className
      )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
