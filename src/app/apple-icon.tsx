import { renderIcon } from "@/lib/icon-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  // iOS rounds the corners itself.
  return renderIcon(size.width, { rounded: false, scale: 0.5 });
}
