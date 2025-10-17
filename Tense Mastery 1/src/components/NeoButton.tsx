import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NeoButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  glow?: boolean;
}

const NeoButton = ({ children, onClick, className, glow = false }: NeoButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "neo rounded-full px-8 py-4 font-semibold text-foreground transition-smooth",
        "hover:neo-inset active:scale-95",
        glow && "text-primary glow-red",
        className
      )}
    >
      {children}
    </button>
  );
};

export default NeoButton;
