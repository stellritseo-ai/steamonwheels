import { createFileRoute } from "@tanstack/react-router";
import { ServicesHubPage } from "@/components/site/ServicesHubPage";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Exterior Cleaning & Pressure Washing Services | Huntersville, Davidson, Maiden & Lake Norman NC" },
      {
        name: "description",
        content:
          "Explore residential & commercial pressure washing, house washing, soft washing, roof, driveway & concrete cleaning in Huntersville, Davidson, Maiden, Lincoln County & Mooresville NC.",
      },
      {
        name: "keywords",
        content:
          "Pressure Washing Huntersville NC, House Washing Davidson NC, Soft Washing Maiden NC, Roof Cleaning Lincoln County NC, Concrete Cleaning Mooresville NC, Commercial Pressure Washing Lake Norman",
      },
      { property: "og:title", content: "Exterior Cleaning & Pressure Washing Services | Huntersville, Davidson, Maiden & Lake Norman NC" },
      {
        property: "og:description",
        content:
          "Professional pressure washing, soft washing, roof cleaning, driveway & concrete cleaning across Huntersville, Davidson, Maiden, Lincoln County, Mooresville & Lake Norman NC.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services" }],
  }),
  component: ServicesHubRoute,
});

function ServicesHubRoute() {
  return <ServicesHubPage />;
}
