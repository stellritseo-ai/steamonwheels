import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPageTemplate } from "@/components/site/services/ServiceDetailPageTemplate";
import { servicesData } from "@/lib/servicesData";

const config = servicesData["roof-cleaning"];

export const Route = createFileRoute("/services/roof-cleaning")({
  head: () => ({
    meta: [
      { title: config.metaTitle },
      { name: "description", content: config.metaDescription },
      { name: "keywords", content: "roof cleaning Denver NC, roof washing Lake Norman NC, roof cleaning Lake Hickory NC, soft wash roof cleaning Denver NC, roof soft washing Lake Norman NC, roof cleaning near me, algae roof cleaning Lake Hickory NC, moss removal roof Denver NC, black streak roof cleaning Lake Norman" },
      { property: "og:title", content: config.metaTitle },
      { property: "og:description", content: config.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services/roof-cleaning" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services/roof-cleaning" }],
  }),
  component: RoofCleaningRoute,
});

function RoofCleaningRoute() {
  return <ServiceDetailPageTemplate config={config} />;
}
