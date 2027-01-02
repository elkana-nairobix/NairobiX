import { createOpenGraphImage } from "@/lib/opengraph-image";

export const alt = "NairobiX — Insights";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return createOpenGraphImage({
    eyebrow: "NAIROBIX INSIGHTS",
    title: "A different perspective. A better way forward.",
    subtitle: "Business · Marketing · Technology",
  });
}
