import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPageTemplate } from "@/components/site/services/ServiceDetailPageTemplate";
import { servicesData } from "@/lib/servicesData";

const config = servicesData["soft-washing"];

export const Route = createFileRoute("/services/soft-washing")({
  head: () => ({
    meta: [
      { title: config.metaTitle },
      { name: "description", content: config.metaDescription },
      { name: "keywords", content: "soft washing Denver NC, soft washing Lake Norman NC, soft washing Lake Hickory NC, low pressure house washing Denver NC, exterior soft washing near me, soft wash siding cleaning Lake Norman" },
      { property: "og:title", content: config.metaTitle },
      { property: "og:description", content: config.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services/soft-washing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services/soft-washing" }],
  }),
  component: SoftWashingRoute,
});

function SoftWashingRoute() {
  return <ServiceDetailPageTemplate config={config} />;
}
