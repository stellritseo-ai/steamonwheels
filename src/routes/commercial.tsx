import { createFileRoute } from "@tanstack/react-router";
import { CommercialPage } from "@/components/site/CommercialPage";

export const Route = createFileRoute("/commercial")({
  head: () => ({
    meta: [
      { title: "Commercial Building & Storefront Washing Huntersville, Davidson & Lincoln County NC" },
      {
        name: "description",
        content:
          "Commercial building washing, parking lot degreasing, storefront & dumpster pad cleaning in Huntersville, Davidson, Maiden, Lincoln County & Mooresville NC. Call (704) 516-9509.",
      },
      { name: "keywords", content: "Commercial Building Washing Huntersville NC, Storefront Washing Davidson NC, Commercial Pressure Washing Maiden NC, Lincoln County Commercial Exterior Cleaning" },
      { property: "og:title", content: "Commercial Building & Storefront Washing Huntersville, Davidson & Lincoln County NC" },
      {
        property: "og:description",
        content:
          "Elevate your business image with industrial hot-water power washing. Fully licensed, insured, COI available. Call David Hudson: (704) 516-9509.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services/commercial-pressure-washing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services/commercial-pressure-washing" }],
  }),
  component: CommercialRoute,
});

function CommercialRoute() {
  return <CommercialPage />;
}
