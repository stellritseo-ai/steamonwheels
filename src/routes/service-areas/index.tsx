import { createFileRoute } from "@tanstack/react-router";
import { ServiceAreasHubPage } from "@/components/site/ServiceAreasHubPage";

export const Route = createFileRoute("/service-areas/")({
  head: () => ({
    meta: [
      { title: "Service Areas | Huntersville, Davidson, Maiden, Lincoln County & Lake Norman NC" },
      {
        name: "description",
        content:
          "Steam On Wheels provides residential & commercial pressure washing, house washing & roof cleaning in Huntersville, Davidson, Maiden, Lincoln County, Mooresville & Lake Norman NC.",
      },
      {
        name: "keywords",
        content:
          "Pressure Washing Service Areas NC, Pressure Washing Huntersville NC, Pressure Washing Davidson NC, Pressure Washing Maiden NC, Pressure Washing Lincoln County NC, Pressure Washing Mooresville NC, Pressure Washing Lake Norman NC",
      },
      { property: "og:title", content: "Service Areas | Huntersville, Davidson, Maiden, Lincoln County & Lake Norman NC" },
      {
        property: "og:description",
        content:
          "Explore Steam On Wheels exterior cleaning coverage across Huntersville, Davidson, Maiden, Lincoln County, Mooresville, and Lake Norman, NC.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/service-areas" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/service-areas" }],
  }),
  component: ServiceAreasHubRoute,
});

function ServiceAreasHubRoute() {
  return <ServiceAreasHubPage />;
}
