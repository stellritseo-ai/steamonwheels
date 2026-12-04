import { createFileRoute } from "@tanstack/react-router";
import { PaintingServicePage } from "@/components/site/PaintingServicePage";

export const Route = createFileRoute("/painting-service")({
  head: () => ({
    meta: [
      { title: "Exterior Painting & Deck Staining Prep | Huntersville, Davidson, Maiden & Lake Norman NC" },
      {
        name: "description",
        content:
          "Refresh your property with exterior house painting, trim accenting, deck staining & power wash surface prep in Huntersville, Davidson, Maiden, Lincoln County & Mooresville NC. (704) 516-9509.",
      },
      { name: "keywords", content: "Exterior Painting Huntersville NC, Deck Staining Davidson NC, Exterior Painter Maiden NC, Lincoln County Power Wash Paint Prep" },
      { property: "og:title", content: "Exterior Painting & Deck Staining Prep | Huntersville, Davidson, Maiden & Lake Norman NC" },
      {
        property: "og:description",
        content:
          "Cleaning-first surface preparation for paint jobs that last a decade. Owner-led quality by David Hudson. Call (704) 516-9509.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/painting-service" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/painting-service" }],
  }),
  component: PaintingServiceRoute,
});

function PaintingServiceRoute() {
  return <PaintingServicePage />;
}
