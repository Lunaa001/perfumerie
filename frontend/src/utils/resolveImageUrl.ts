import { UPLOADS_BASE_URL } from "../config/constants";

export function resolveImageUrl(url: string): string {
  if (/^https?:\/\//.test(url)) return url;
  return `${UPLOADS_BASE_URL}${url}`;
}
