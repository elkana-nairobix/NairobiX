import { createOpenGraphImage } from "@/lib/opengraph-image";

export const alt = "NairobiX — Growth and Digital Transformation Partner";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return createOpenGraphImage({
    eyebrow: "NAIROBIX",
    title: "Growth handled as one",
    subtitle: "Strategy · Marketing · CRM · Automation · Digital",
  });
}
