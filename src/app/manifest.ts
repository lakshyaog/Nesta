import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nestaliving - Experience Home",
    short_name: "Nestaliving",
    description:
      "Fully furnished PG residences at Jagat Farm and Alpha, Greater Noida.",
    start_url: "/",
    display: "standalone",
    background_color: "#2a1d18",
    theme_color: "#1f1511",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
