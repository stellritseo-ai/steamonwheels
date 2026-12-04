import { createFileRoute } from "@tanstack/react-router";
import { SidingCleaningPage } from "@/components/site/SidingCleaningPage";

export const Route = createFileRoute("/siding-cleaning")({
  head: () => ({
    meta: [
      { title: "Exterior Siding & Gutter Soft Washing | Huntersville, Davidson & Mooresville NC" },
      {
        name: "description",
        content:
          "Gently clean vinyl siding, brick, Hardie board, stucco & gutters with low-pressure soft washing across Huntersville, Davidson, Maiden, Lincoln County & Mooresville NC. Call (704) 516-9509.",
      },
      { name: "keywords", content: "Siding Cleaning Huntersville NC, Exterior House Cleaning Davidson NC, Soft Wash Siding Maiden NC, Brick Cleaning Lincoln County NC, Gutter Cleaning Mooresville NC" },
      { property: "og:title", content: "Exterior Siding & Gutter Soft Washing | Huntersville, Davidson & Mooresville NC" },
      {
        property: "og:description",
        content:
          "Reveal the true beauty of your home's exterior with soft-wash siding cleaning. 15+ years experience, licensed & insured. Call David Hudson: (704) 516-9509.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services/house-washing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services/house-washing" }],
  }),
  component: SidingCleaningRoute,
});

function SidingCleaningRoute() {
  return <SidingCleaningPage />;
}
