import { createOpenGraphImage } from "@/lib/opengraph-image";

export const alt = "NairobiX — About NairobiX";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return createOpenGraphImage({
    eyebrow: "ABOUT NAIROBIX",
    title: "A partner who sees the whole system",
    subtitle: "Strategy · Marketing · CRM · Automation · Digital",
  });
}
