export default function manifest() {
  return {
    name: "My-Team Sports",
    short_name: "My-Team",
    description:
      "Your team's roster, schedule, live scoring, stats, playbook, photos and film in one place. Parents need no app and no account.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0a0e1a",
    theme_color: "#0a0e1a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
