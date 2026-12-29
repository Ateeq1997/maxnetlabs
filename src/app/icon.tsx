import { renderIcon } from "@/lib/icon-image";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  // The "M" is a little larger than in the source art so it reads at 16px.
  return renderIcon(size.width, { rounded: true, scale: 0.6 });
}
