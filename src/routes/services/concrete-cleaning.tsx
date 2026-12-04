import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPageTemplate } from "@/components/site/services/ServiceDetailPageTemplate";
import { servicesData } from "@/lib/servicesData";

const config = servicesData["concrete-cleaning"];

export const Route = createFileRoute("/services/concrete-cleaning")({
  head: () => ({
    meta: [
      { title: config.metaTitle },
      { name: "description", content: config.metaDescription },
      { name: "keywords", content: "concrete cleaning Denver NC, concrete pressure washing Lake Norman NC, concrete cleaning Lake Hickory NC, patio cleaning Denver NC, sidewalk cleaning Lake Norman, pool deck cleaning Lake Hickory" },
      { property: "og:title", content: config.metaTitle },
      { property: "og:description", content: config.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services/concrete-cleaning" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services/concrete-cleaning" }],
  }),
  component: ConcreteCleaningRoute,
});

function ConcreteCleaningRoute() {
  return <ServiceDetailPageTemplate config={config} />;
}
