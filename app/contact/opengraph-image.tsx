import { createOpenGraphImage } from "@/lib/opengraph-image";

export const alt = "NairobiX — Contact";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return createOpenGraphImage({
    eyebrow: "CONTACT NAIROBIX",
    title: "Start a conversation about growth",
    subtitle: "Nairobi, Kenya · Assessment · Consultation",
  });
}
