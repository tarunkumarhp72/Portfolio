import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";

import {
  Button as ButtonPrimitive,
  type ButtonProps as ButtonPrimitiveProps,
} from "@/components/animate-ui/primitives/buttons/button";
import { cn } from "@/lib/utils";
import { useControlledState } from "@/hooks/use-controlled-state";

const buttonVariants = cva(
  "relative flex shrink-0 items-center justify-center rounded-sm outline-none transition-[box-shadow,_color,_background-color,_border-color,_outline-color,_text-decoration-color,_fill,_stroke] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-signal-deep",
        accent: "bg-accent text-accent-foreground shadow-xs hover:bg-accent/90",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        outline:
          "border border-border bg-transparent hover:border-line-strong hover:bg-paper-raised",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-paper-sunk",
        ghost: "hover:bg-paper-raised",
        link: "text-signal-deep underline-offset-4 hover:underline",
      },
      size: {
        default: "size-9",
        xs: "size-7 rounded-sm [&_svg:not([class*='size-'])]:size-3.5",
        sm: "size-8 rounded-sm",
        lg: "size-10 rounded-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type IconProp = React.ElementType | React.ReactNode;

type CopyButtonProps = Omit<ButtonPrimitiveProps, "children"> &
  VariantProps<typeof buttonVariants> & {
    content: string;
    copied?: boolean;
    onCopiedChange?: (copied: boolean, content?: string) => void;
    delay?: number;
    icon?: IconProp;
    ariaLabel?: string;
  };

function CopyButton({
  className,
  content,
  copied,
  onCopiedChange,
  onClick,
  variant,
  size,
  icon,
  delay = 2400,
  ariaLabel,
  ...props
}: CopyButtonProps) {
  const [isCopied, setIsCopied] = useControlledState({
    value: copied,
    onChange: onCopiedChange,
  });

  const handleCopy = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (isCopied) return;

      if (content) {
        navigator.clipboard
          .writeText(content)
          .then(() => {
            setIsCopied(true);
            onCopiedChange?.(true, content);

            window.setTimeout(() => {
              setIsCopied(false);
              onCopiedChange?.(false);
            }, delay);
          })
          .catch((error) => {
            console.error("Error copying content", error);
          });
      }
    },
    [onClick, isCopied, content, setIsCopied, onCopiedChange, delay],
  );

  const renderIcon = () => {
    if (isCopied) {
      return <Check strokeWidth={2.5} className="text-primary" />;
    }

    if (React.isValidElement(icon)) {
      return icon;
    }

    if (typeof icon === "function") {
      const IconComp = icon;
      return <IconComp strokeWidth={2} className="text-muted-foreground" />;
    }

    return <Copy strokeWidth={2} className="text-muted-foreground" />;
  };

  return (
    <ButtonPrimitive
      data-slot="copy-button"
      aria-label={ariaLabel || "Copy to clipboard"}
      className={cn(buttonVariants({ variant, size }), className)}
      onClick={handleCopy}
      {...props}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={isCopied ? "check" : "copy"}
          data-slot="copy-button-icon"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ type: "spring", duration: 0.3, bounce: 0.2 }}
        >
          {renderIcon()}
        </motion.span>
      </AnimatePresence>
    </ButtonPrimitive>
  );
}

export { CopyButton, buttonVariants, type CopyButtonProps };
