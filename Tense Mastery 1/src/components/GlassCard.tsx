import { ReactNode, CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  style?: CSSProperties;
}

const GlassCard = ({ children, className, hover = true, style }: GlassCardProps) => {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-6 transition-smooth",
        hover && "hover:glass-strong hover:scale-105",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
};

export default GlassCard;
