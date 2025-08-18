import { cn } from "@/lib/utils";

interface ProductCircleProps {
  image: string;
  alt: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const ProductCircle = ({ image, alt, size = "md", className }: ProductCircleProps) => {
  const sizeClasses = {
    sm: "w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24",
    md: "w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 xl:w-36 xl:h-36",
    lg: "w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 xl:w-44 xl:h-44"
  };

  return (
    <div 
      className={cn(
        "rounded-full border-2 sm:border-4 lg:border-[6px] border-accent overflow-hidden animate-float will-change-transform gpu-accelerated",
        "shadow-[var(--shadow-orange-glow)] transition-[var(--transition-spring)]",
        "hover:scale-105 hover:shadow-[0_15px_50px_hsl(var(--orange-accent)/0.5)] hover:rotate-3 card-hover-float",
        "relative group cursor-pointer interactive-element focus-ring-enhanced",
        sizeClasses[size],
        className
      )}
      tabIndex={0}
      role="button"
      aria-label={alt}
    >
      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-orange-400/20 to-red-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm -z-10" />
      
      {/* Enhanced border glow */}
      <div className="absolute inset-0 rounded-full border-2 sm:border-4 lg:border-[6px] border-orange-300/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <img 
        src={image} 
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 relative z-10 image-hover-scale"
        loading="lazy"
      />
      
      {/* Subtle inner shadow */}
      <div className="absolute inset-0 rounded-full shadow-inner opacity-20 pointer-events-none" />
      
      {/* Shimmer effect on hover */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
    </div>
  );
};