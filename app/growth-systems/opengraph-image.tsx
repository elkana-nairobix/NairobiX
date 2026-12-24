import { createOpenGraphImage } from "@/lib/opengraph-image";

export const alt = "NairobiX — Marketing and technology solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return createOpenGraphImage({
    eyebrow: "NAIROBIX SOLUTIONS",
    title: "Marketing and technology, working together",
    subtitle: "Solutions built around your business",
  });
}
