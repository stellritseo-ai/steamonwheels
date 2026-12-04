import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPageTemplate } from "@/components/site/services/ServiceDetailPageTemplate";
import { servicesData } from "@/lib/servicesData";

const config = servicesData["commercial-pressure-washing"];

export const Route = createFileRoute("/services/commercial-pressure-washing")({
  head: () => ({
    meta: [
      { title: config.metaTitle },
      { name: "description", content: config.metaDescription },
      { name: "keywords", content: "commercial pressure washing Denver NC, commercial pressure washing Lake Norman NC, commercial pressure washing Lake Hickory NC, commercial power washing Hickory NC, commercial exterior cleaning Denver NC, commercial building washing Lake Norman, storefront pressure washing Denver NC, parking lot pressure washing Lake Hickory NC" },
      { property: "og:title", content: config.metaTitle },
      { property: "og:description", content: config.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services/commercial-pressure-washing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services/commercial-pressure-washing" }],
  }),
  component: CommercialPressureWashingRoute,
});

function CommercialPressureWashingRoute() {
  return <ServiceDetailPageTemplate config={config} />;
}
