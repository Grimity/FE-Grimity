import { serviceUrl } from "./serviceurl";

export const imageUrl = process.env.NEXT_PUBLIC_IMAGE_URL;

export const DEFAULT_THUMBNAIL = `${serviceUrl}/image/thumbnail-default.png`;

export const THUMBNAIL_PATH = "/image/thumbnail.png";

export const ADULT_ONLY_IMAGE_PATH = "/image/adult-only.png";
