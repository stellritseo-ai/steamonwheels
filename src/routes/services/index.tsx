import { createFileRoute } from "@tanstack/react-router";
import { ServicesHubPage } from "@/components/site/ServicesHubPage";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Exterior Cleaning & Pressure Washing Services | Denver, Lake Norman & Lake Hickory NC" },
      {
        name: "description",
        content:
          "Explore complete pressure washing, soft roof cleaning, house washing, concrete cleaning & 24/7 emergency services in Denver, Lake Norman & Lake Hickory, NC. Call (704) 516-9509.",
      },
      {
        name: "keywords",
        content:
          "Pressure Washing Services Denver NC, Exterior Cleaning Lake Norman, Pressure Washing Lake Hickory NC, House Washing Services Denver NC, Roof Cleaning Lake Norman, Commercial Pressure Washing NC",
      },
      { property: "og:title", content: "Exterior Cleaning & Pressure Washing Services | Denver, Lake Norman & Lake Hickory NC" },
      {
        property: "og:description",
        content:
          "Professional pressure washing, soft washing, roof cleaning & concrete restoration across Denver, Lake Norman & Lake Hickory, NC. 15+ years experience.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://steamonwheelsnc.com/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://steamonwheelsnc.com/services" }],
  }),
  component: ServicesHubRoute,
});

function ServicesHubRoute() {
  return <ServicesHubPage />;
}
