// 이미지 CDN이 리사이즈해 주는 너비. 그 외의 ?s= 값은 원본을 그대로 돌려준다.
export type ImageSize = 300 | 600 | 1200;

export interface ResponsiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  mobileSize?: ImageSize;
  desktopSize?: ImageSize;
}
