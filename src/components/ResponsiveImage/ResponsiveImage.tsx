import { forwardRef, useImperativeHandle, memo } from "react";

import { useInViewImage } from "@/hooks/useInViewImage";

import { ResponsiveImageProps } from "./ResponsiveImage.types";

const placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"%3E%3C/svg%3E';

const ResponsiveImage = memo(
  forwardRef<HTMLImageElement, ResponsiveImageProps>(
    ({ src, alt = "", mobileSize = 600, desktopSize = 1200, ...props }, forwardedRef) => {
      const { imgRef, imageSrc, isInView } = useInViewImage(src);
      useImperativeHandle(forwardedRef, () => imgRef.current!);

      return (
        <picture>
          {isInView && (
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
            onError={(e) => {
              e.currentTarget.src = placeholder;
            }}
            {...props}
          />
        </picture>
      );
    },
  ),
);

ResponsiveImage.displayName = "ResponsiveImage";

export default ResponsiveImage;
