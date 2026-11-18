import { createFileRoute } from "@tanstack/react-router";
import { ServiceAreasHubPage } from "@/components/site/ServiceAreasHubPage";

export const Route = createFileRoute("/service-areas/")({
  head: () => ({
    meta: [
      { title: "Service Areas | Pressure Washing Denver, Lake Norman & Lake Hickory NC" },
      {
        name: "description",
        content:
          "Steam On Wheels provides professional pressure washing, roof cleaning & house washing across Denver, Lake Norman, Lake Hickory, Sherrills Ford, Cornelius, Davidson, Huntersville & Mooresville NC. Call (704) 516-9509.",
      },
      {
        name: "keywords",
        content:
          "Pressure Washing Service Areas NC, Pressure Washing Denver NC, Pressure Washing Lake Norman NC, Pressure Washing Lake Hickory NC, House Washing Denver NC, Roof Cleaning Lake Hickory, Pressure Washing Sherrills Ford",
      },
      { property: "og:title", content: "Service Areas | Pressure Washing Denver, Lake Norman & Lake Hickory NC" },
      {
        property: "og:description",
        content:
          "Explore our North Carolina service areas across Denver, Lake Norman, Lake Hickory, and surrounding counties. 15+ years experience, licensed & insured.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://steamonwheelsnc.com/service-areas" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://steamonwheelsnc.com/service-areas" }],
  }),
  component: ServiceAreasHubRoute,
});

function ServiceAreasHubRoute() {
  return <ServiceAreasHubPage />;
}
