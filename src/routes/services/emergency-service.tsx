import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPageTemplate } from "@/components/site/services/ServiceDetailPageTemplate";
import { servicesData } from "@/lib/servicesData";

const config = servicesData["emergency-service"];

export const Route = createFileRoute("/services/emergency-service")({
  head: () => ({
    meta: [
      { title: config.metaTitle },
      { name: "description", content: config.metaDescription },
      { name: "keywords", content: "24/7 pressure washing Denver NC, emergency pressure washing Lake Norman NC, emergency pressure washing Lake Hickory NC, 24 hour pressure washing Denver NC, emergency exterior cleaning Lake Norman, 24/7 emergency exterior cleaning, emergency pressure washing near me, emergency commercial cleaning Denver NC" },
      { property: "og:title", content: config.metaTitle },
      { property: "og:description", content: config.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services/emergency-service" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services/emergency-service" }],
  }),
  component: EmergencyServiceRoute,
});

function EmergencyServiceRoute() {
  return <ServiceDetailPageTemplate config={config} />;
}
