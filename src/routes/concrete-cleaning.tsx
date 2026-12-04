import { createFileRoute } from "@tanstack/react-router";
import { ConcreteCleaningPage } from "@/components/site/ConcreteCleaningPage";

export const Route = createFileRoute("/concrete-cleaning")({
  head: () => ({
    meta: [
      { title: "Sidewalk, Patio & Pool Deck Concrete Cleaning | Huntersville, Davidson & Lake Norman NC" },
      {
        name: "description",
        content:
          "Restore driveways, sidewalks, patios, brick & pool decks with commercial rotary surface cleaning in Huntersville, Davidson, Maiden, Lincoln County & Mooresville NC. (704) 516-9509.",
      },
      { name: "keywords", content: "Sidewalk Pressure Washing Huntersville NC, Patio Cleaning Davidson NC, Pool Deck Cleaning Lake Norman, Concrete Cleaning Maiden NC, Lincoln County" },
      { property: "og:title", content: "Sidewalk, Patio & Pool Deck Concrete Cleaning | Huntersville, Davidson & Lake Norman NC" },
      {
        property: "og:description",
        content:
          "Erase stubborn engine oil stains, tire scuffs, and algae from concrete surfaces with hot-water pressure washing. Call David Hudson: (704) 516-9509.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services/concrete-cleaning" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services/concrete-cleaning" }],
  }),
  component: ConcreteCleaningRoute,
});

function ConcreteCleaningRoute() {
  return <ConcreteCleaningPage />;
}
