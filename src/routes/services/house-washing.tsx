import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPageTemplate } from "@/components/site/services/ServiceDetailPageTemplate";
import { servicesData } from "@/lib/servicesData";

const config = servicesData["house-washing"];

export const Route = createFileRoute("/services/house-washing")({
  head: () => ({
    meta: [
      { title: config.metaTitle },
      { name: "description", content: config.metaDescription },
      { name: "keywords", content: "house washing Denver NC, house washing Lake Norman NC, house washing Lake Hickory NC, soft wash house washing Denver NC, residential exterior cleaning Lake Norman, home exterior cleaning Lake Hickory NC, siding cleaning Denver NC" },
      { property: "og:title", content: config.metaTitle },
      { property: "og:description", content: config.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services/house-washing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services/house-washing" }],
  }),
  component: HouseWashingRoute,
});

function HouseWashingRoute() {
  return <ServiceDetailPageTemplate config={config} />;
}
