import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "secondary";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ name, children, className, variant = "default", size = "md", ...props }, ref) => {
    const baseStyles =
      "font-medium rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      default: "bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700",
      outline: "border border-gray-300 text-gray-700 hover:bg-gray-50",
      secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-6 py-3 text-lg",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children ?? name}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
