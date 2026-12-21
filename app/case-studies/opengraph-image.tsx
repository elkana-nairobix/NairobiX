import { createOpenGraphImage } from "@/lib/opengraph-image";

export const alt = "NairobiX — Case Studies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return createOpenGraphImage({
    eyebrow: "CASE STUDIES",
    title: "From business problem to connected system",
    subtitle: "Concept engagements · System design · Practical outcomes",
  });
}
