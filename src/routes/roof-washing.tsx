import { createFileRoute } from "@tanstack/react-router";
import { RoofWashingPage } from "@/components/site/RoofWashingPage";

export const Route = createFileRoute("/roof-washing")({
  head: () => ({
    meta: [
      { title: "Soft Wash Roof Algae Removal | Huntersville, Davidson, Maiden & Lincoln County NC" },
      {
        name: "description",
        content:
          "Safely remove black algae streaks (Gloeocapsa magma), moss & lichen with 100% shingle-safe soft wash roof cleaning in Huntersville, Davidson, Maiden, Lincoln County & Mooresville NC. (704) 516-9509.",
      },
      { name: "keywords", content: "Roof Soft Washing Huntersville NC, Roof Cleaning Davidson NC, Roof Washing Maiden NC, Lincoln County Roof Cleaning, Shingle Algae Removal" },
      { property: "og:title", content: "Soft Wash Roof Algae Removal | Huntersville, Davidson, Maiden & Lincoln County NC" },
      {
        property: "og:description",
        content:
          "Protect your roof investment with 100% shingle-safe soft washing. Zero high-pressure damage. Call David Hudson: (704) 516-9509.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services/roof-cleaning" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services/roof-cleaning" }],
  }),
  component: RoofWashingRoute,
});

function RoofWashingRoute() {
  return <RoofWashingPage />;
}
