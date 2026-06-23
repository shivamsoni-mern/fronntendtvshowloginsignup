"use client";
import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageWithFallbackProps {
  src?: string | null;
  alt: string;
  width: number;
  height: number;
  className?: string;
  fill?: boolean;
}

const PLACEHOLDER_SRC = "/placeholder.svg";

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  width,
  height,
  className,
  fill = false,
}) => {
  const [imgSrc, setImgSrc] = useState<string>(src || PLACEHOLDER_SRC);
  const [hasError, setHasError] = useState(!src);

  const handleError = () => {
    setImgSrc(PLACEHOLDER_SRC);
    setHasError(true);
  };

  if (fill) {
    return (
      <Image
        src={imgSrc}
        alt={alt}
        fill
        className={cn("object-cover", hasError && "object-contain", className)}
        onError={handleError}
        unoptimized={hasError}
      />
    );
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      className={cn("object-cover", hasError && "object-contain", className)}
      onError={handleError}
      unoptimized={hasError}
    />
  );
};

export { ImageWithFallback };