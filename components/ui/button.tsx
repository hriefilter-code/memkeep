import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-sage-700 text-cream-50 hover:bg-sage-800 shadow-[0_1px_2px_rgba(55,68,47,0.06),0_4px_12px_rgba(55,68,47,0.08),0_24px_48px_-16px_rgba(55,68,47,0.12)] hover:shadow-[0_2px_4px_rgba(55,68,47,0.08),0_8px_24px_-8px_rgba(55,68,47,0.12),0_32px_64px_-16px_rgba(55,68,47,0.18)] hover:-translate-y-0.5",
        outline:
          "border border-warm-200 bg-cream-50/60 backdrop-blur text-ink-800 hover:bg-cream-100 hover:border-sage-300",
        ghost:
          "text-ink-800 hover:bg-cream-100",
        secondary:
          "bg-cream-100 text-sage-800 hover:bg-cream-200 border border-warm-200",
        link:
          "text-sage-700 underline-offset-4 hover:underline rounded-none",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-[15px]",
        xl: "h-16 px-10 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
