import { cloudifyUrl } from "../lib/cloudify";

export default function manifest() {
  return {
    name: "Faizi Ahmed | Full-Stack Web Developer Portfolio",
    short_name: "Faizi Ahmed",
    description:
      "Full-Stack Web Developer & Team Lead specializing in MERN Stack, Next.js, Three.js, REST APIs, and VPS deployment.",
    start_url: "/",
    display: "standalone",
    background_color: "#010103",
    theme_color: "#010103",
    icons: [
      {
        src: cloudifyUrl("/assets/FAIZI_LOGO.webp"),
        sizes: "512x512",
        type: "image/webp",
      },
    ],
  };
}
