import { withBasePath } from "@/lib/paths";

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
};

export function SiteImage({
  src,
  alt,
  className,
  width,
  height,
  priority = false,
}: SiteImageProps) {
  return (
    // Static export + GitHub Pages basePath: local files are referenced with withBasePath().
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBasePath(src)}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
