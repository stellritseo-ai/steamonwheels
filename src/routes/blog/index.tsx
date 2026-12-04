import { createFileRoute } from "@tanstack/react-router";
import { BlogHubPage } from "@/components/site/BlogHubPage";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Exterior Cleaning & Pressure Washing Blog | Steam On Wheels LLC" },
      {
        name: "description",
        content:
          "Exterior cleaning guides, soft washing tips & maintenance advice for Huntersville, Davidson, Maiden, Lincoln County, Mooresville & Lake Norman NC.",
      },
      {
        name: "keywords",
        content:
          "Pressure Washing Blog NC, Soft Washing Huntersville NC, Roof Cleaning Davidson NC, Exterior Cleaning Maiden NC, Driveway Cleaning Lincoln County NC",
      },
      { property: "og:title", content: "Exterior Cleaning & Pressure Washing Blog | Steam On Wheels LLC" },
      {
        property: "og:description",
        content:
          "Helpful exterior cleaning guides and North Carolina maintenance advice for Huntersville, Davidson, Maiden, Lincoln County & Mooresville homeowners.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/blog" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/blog" }],
  }),
  component: BlogHubRoute,
});

function BlogHubRoute() {
  return <BlogHubPage />;
}
