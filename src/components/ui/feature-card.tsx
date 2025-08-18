import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  image: string;
  alt: string;
  className?: string;
}

export const FeatureCard = ({ title, image, alt, className }: FeatureCardProps) => {
  return (
    <div 
      className={cn(
        "relative rounded-2xl sm:rounded-3xl lg:rounded-[2rem] overflow-hidden border-2 sm:border-4 lg:border-[6px] border-accent",
        "shadow-[var(--shadow-orange-glow)] transition-[var(--transition-spring)]",
        "hover:scale-105 hover:shadow-[0_20px_60px_hsl(var(--orange-accent)/0.4)] hover:rotate-1 card-hover-float",
        "group cursor-pointer will-change-transform gpu-accelerated interactive-element focus-ring-enhanced",
        className
      )}
      tabIndex={0}
      role="button"
      aria-label={title}
    >
      <div className="aspect-[4/3] overflow-hidden relative image-hover-scale">
        <img 
          src={image} 
          alt={alt}
          className="w-full h-full object-cover transition-[var(--transition-elastic)] group-hover:scale-115 group-hover:rotate-1 gpu-accelerated"
          loading="lazy"
        />
        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
      </div>
      
      <div className="absolute top-2 sm:top-4 lg:top-6 left-2 sm:left-4 lg:left-6 right-2 sm:right-4 lg:right-6">
        <div className="bg-accent text-accent-foreground px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transform -rotate-2 shadow-lg group-hover:rotate-0 group-hover:scale-105 transition-all duration-300">
          {title}
        </div>
      </div>
      
      {/* Subtle border glow */}
      <div className="absolute inset-0 rounded-2xl sm:rounded-3xl lg:rounded-[2rem] border border-orange-300/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Enhanced glow effect */}
      <div className="absolute inset-0 rounded-2xl sm:rounded-3xl lg:rounded-[2rem] bg-gradient-to-tr from-orange-500/10 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10" />
    </div>
  );
};