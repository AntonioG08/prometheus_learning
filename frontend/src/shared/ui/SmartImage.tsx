// <img> that shows a placeholder when the file is missing or fails to load.
// Lets us wire every image now and drop the real files in public/images/ later.
import { useState, type ReactNode } from "react";

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallback: ReactNode; // what to render while the file does not exist
};

export default function SmartImage({ src, alt, className, fallback }: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return <>{fallback}</>;
  }
  return <img src={src} alt={alt} className={className} onError={() => setFailedSrc(src)} />;
}
