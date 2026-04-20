import { useState, useRef, useEffect, ImgHTMLAttributes } from "react";

interface OptimizedImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  webpSrc?: string;
  alt: string;
  width?: number;
  height?: number;
  aspectRatio?: string;
  priority?: boolean;
  placeholderColor?: string;
  className?: string;
  containerClassName?: string;
}

const OptimizedImage = ({
  src,
  webpSrc,
  alt,
  width,
  height,
  aspectRatio,
  priority = false,
  placeholderColor = "hsl(var(--muted))",
  className = "",
  containerClassName = "",
  ...rest
}: OptimizedImageProps) => {
  const [isLoaded, setIsLoaded] = useState(priority);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setIsLoaded(true);
    }
  }, []);

  const loadingAttr = priority ? "eager" as const : "lazy" as const;
  const fetchPriorityAttr = priority ? "high" as const : "auto" as const;

  const aspectStyle = aspectRatio ? { aspectRatio } : {};
  const bgStyle = { backgroundColor: placeholderColor };

  const imgElement = (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loadingAttr}
      decoding={priority ? "sync" : "async"}
      {...({ fetchpriority: fetchPriorityAttr } as Record<string, string>)}
      onLoad={() => setIsLoaded(true)}
      className={`${priority ? "" : "transition-opacity duration-300"} ${isLoaded ? "opacity-100" : "opacity-0"} ${className}`}
      style={aspectStyle}
      {...rest}
    />
  );

  // If we have a webp source, wrap in <picture>
  if (webpSrc) {
    return (
      <div className={containerClassName} style={{ ...bgStyle, ...aspectStyle, overflow: "hidden" }}>
        <picture>
          <source srcSet={webpSrc} type="image/webp" />
          <source srcSet={src} type={src.endsWith(".png") ? "image/png" : "image/jpeg"} />
          {imgElement}
        </picture>
      </div>
    );
  }

  // Auto-detect webp: if src ends with .webp, also provide fallback
  // For standard images, just wrap with blur-up container
  return (
    <div className={containerClassName} style={{ ...bgStyle, ...aspectStyle, overflow: "hidden" }}>
      {imgElement}
    </div>
  );
};

export default OptimizedImage;
