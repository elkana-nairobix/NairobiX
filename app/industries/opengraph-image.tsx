import { createOpenGraphImage } from "@/lib/opengraph-image";

export const alt = "NairobiX — Industries";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return createOpenGraphImage({
    eyebrow: "INDUSTRIES",
    title: "Growth shaped by business context",
    subtitle: "Healthcare · Real estate · Hospitality · More",
  });
}
