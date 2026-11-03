import { OG_SIZE, renderAgencyOgImage } from "@/src/lib/agency-og";

export const alt =
  "Tecgen Soft — ready-made websites for hotels, gadget shops, fashion stores and turfs";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderAgencyOgImage({
    eyebrow: "Ready-made business websites · Dhaka, Bangladesh",
    title: "The Right Software to Grow Your Business.",
    subtitle:
      "Hotel booking · Gadget e-commerce · Fashion e-commerce · Turf booking",
  });
}
