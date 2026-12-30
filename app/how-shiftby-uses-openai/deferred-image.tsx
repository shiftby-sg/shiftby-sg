"use client";

import Image, { type ImageProps, type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = Omit<ImageProps, "src"> & { src: StaticImageData };

// Native lazy loading may fetch several sections ahead on mobile.
// Reserve the original dimensions until the screenshot is near the viewport.
export function DeferredImage({ src, alt, ...props }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!ref.current || !("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "600px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const image = <Image {...props} src={src} alt={alt} />;
  if (near) return image;
  return <>
    <Image ref={ref} width={src.width} height={src.height} alt={alt}
      className="deferred-placeholder" unoptimized
      src={`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${src.width}' height='${src.height}'/%3E`} />
    <noscript><style>{".deferred-placeholder{display:none!important}"}</style>{image}</noscript>
  </>;
}
