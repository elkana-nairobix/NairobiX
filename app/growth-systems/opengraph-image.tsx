import { createOpenGraphImage } from "@/lib/opengraph-image";

export const alt = "NairobiX — Growth Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return createOpenGraphImage({
    eyebrow: "GROWTH SYSTEMS",
    title: "Build growth as one connected system",
    subtitle: "Six capabilities designed around your business",
  });
}
