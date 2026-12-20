import { forwardRef, useImperativeHandle, memo, useState } from "react";

import { useInViewImage } from "@/hooks/useInViewImage";

import { ResponsiveImageProps } from "./ResponsiveImage.types";

const placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"%3E%3C/svg%3E';

const ResponsiveImage = memo(
  forwardRef<HTMLImageElement, ResponsiveImageProps>(
    ({ src, alt = "", mobileSize = 600, desktopSize = 1200, ...props }, forwardedRef) => {
      const { imgRef, imageSrc, isInView } = useInViewImage(src);
      useImperativeHandle(forwardedRef, () => imgRef.current!);
      const [failedSrc, setFailedSrc] = useState<string | null>(null);

      return (
        <picture>
          {/* 로드에 실패하면 source 를 없앤다. img.src 만 바꾸면 source 가 깨진 URL 을 계속 골라
              error 가 끝없이 반복된다. */}
          {isInView && failedSrc !== src && (
            <>
              <source media="(min-width: 1024px)" srcSet={`${imageSrc}?s=${desktopSize}`} />
              <source srcSet={`${imageSrc}?s=${mobileSize}`} />
            </>
          )}
          {/* img 의 src 에 원본 URL 을 넣지 않는다. React 는 img 를 picture 에 붙이기 전에 src 를
              설정하므로, 다시 마운트될 때 WebKit 이 원본을 내려받는다. 실제 이미지는 source 가 고른다. */}
          <img
            src={placeholder}
            alt={alt}
            ref={imgRef}
            loading="lazy"
            onError={() => setFailedSrc(src)}
            {...props}
          />
        </picture>
      );
    },
  ),
);

ResponsiveImage.displayName = "ResponsiveImage";

export default ResponsiveImage;
