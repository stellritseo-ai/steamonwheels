import { createFileRoute } from "@tanstack/react-router";
import { CommercialPage } from "@/components/site/CommercialPage";

export const Route = createFileRoute("/commercial")({
  head: () => ({
    meta: [
      { title: "Commercial Pressure Washing Denver, Lake Norman & Lake Hickory NC | Steam On Wheels" },
      {
        name: "description",
        content:
          "Professional-grade commercial building washing, parking lot degreasing, storefront washing & warehouse maintenance in Denver, Lake Norman & Lake Hickory, NC. Call (704) 516-9509.",
      },
      { name: "keywords", content: "Commercial Pressure Washing NC, Commercial Building Washing Denver NC, Storefront Pressure Washing Lake Norman, Commercial Parking Lot Cleaning Lake Hickory" },
      { property: "og:title", content: "Commercial Pressure Washing Denver, Lake Norman & Lake Hickory NC | Steam On Wheels" },
      {
        property: "og:description",
        content:
          "Elevate your business image with industrial hot-water power washing. Fully licensed, insured, COI available. Call David Hudson: (704) 516-9509.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://steamonwheelsnc.com/commercial" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://steamonwheelsnc.com/commercial" }],
  }),
  component: CommercialRoute,
});

function CommercialRoute() {
  return <CommercialPage />;
}
