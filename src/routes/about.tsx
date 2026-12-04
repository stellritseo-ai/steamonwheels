import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Steam On Wheels LLC | Pressure Washing Huntersville, Davidson & Lake Norman NC" },
      {
        name: "description",
        content:
          "Over 15 years of Christian-owned, licensed & $2M insured residential and commercial pressure washing led by David Hudson across Huntersville, Davidson, Maiden, Lincoln County, Mooresville & Lake Norman NC.",
      },
      { name: "keywords", content: "About Steam On Wheels, David Hudson Pressure Washing, Huntersville Davidson Maiden Lincoln County Pressure Washing Company, Mooresville Exterior Cleaning" },
      { property: "og:title", content: "About Steam On Wheels LLC | Pressure Washing Huntersville, Davidson & Lake Norman NC" },
      {
        property: "og:description",
        content:
          "15+ years of exterior cleaning expertise. Christian-owned, 100% satisfaction guaranteed. Call David Hudson: (704) 516-9509.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/about" }],
  }),
  component: AboutRoute,
});

function AboutRoute() {
  return <AboutPage />;
}
