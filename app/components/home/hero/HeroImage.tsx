import Image from 'next/image';

interface HeroImageProps {
  src: string;
  alt: string;
  priority?: boolean;
}

export function HeroImage({ src, alt, priority = true }: HeroImageProps) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Glow Effect */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 blur-3xl" />
      
      {/* Image Container */}
      <div className="relative w-full max-w-2xl aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border/50">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
        
        {/* Floating Badge */}
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto">
          <div className="inline-flex items-center gap-2 rounded-lg bg-background/90 backdrop-blur-sm px-3 py-2 text-xs font-medium shadow-lg border border-border/50">
            <div className="flex -space-x-1">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-6 w-6 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 ring-2 ring-background"
                />
              ))}
            </div>
            <span className="text-foreground">
              <span className="font-bold">20+</span> sites launched
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}