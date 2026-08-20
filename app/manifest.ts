import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "咔位｜旅行拍照姿势",
    short_name: "咔位",
    description: "到了景点，马上知道怎么拍。",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f0e9",
    theme_color: "#f4f0e9",
    orientation: "portrait",
    lang: "zh-CN",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
