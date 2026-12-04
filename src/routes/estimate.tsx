import { createFileRoute } from "@tanstack/react-router";
import { EstimatePage } from "@/components/site/EstimatePage";

export const Route = createFileRoute("/estimate")({
  head: () => ({
    meta: [
      { title: "Free Pressure Washing Estimate | Huntersville, Davidson, Maiden & Lincoln County NC" },
      {
        name: "description",
        content:
          "Request a fast, free, no-obligation pressure washing or soft washing estimate for your home or business in Huntersville, Davidson, Maiden, Lincoln County, Mooresville & Lake Norman NC.",
      },
      { name: "keywords", content: "Free Pressure Washing Estimate, Pressure Washing Quote Denver NC, Pressure Washing Quote Lake Norman, Lake Hickory Pressure Washing Quote" },
      { property: "og:title", content: "Free Pressure Washing Estimate Denver, Lake Norman & Lake Hickory NC | Steam On Wheels" },
      {
        property: "og:description",
        content:
          "Transparent pricing with no hidden fees or booking pressure. Call (704) 516-9509 or submit your quote request online.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/estimate" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/estimate" }],
  }),
  component: EstimateRoute,
});

function EstimateRoute() {
  return <EstimatePage />;
}
