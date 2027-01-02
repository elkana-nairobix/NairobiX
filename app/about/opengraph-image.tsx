import { createOpenGraphImage } from "@/lib/opengraph-image";

export const alt = "NairobiX — About NairobiX";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return createOpenGraphImage({
    eyebrow: "ABOUT NAIROBIX",
    title: "Progress begins with a different perspective.",
    subtitle: "Growth & Digital Transformation Partner",
  });
}
