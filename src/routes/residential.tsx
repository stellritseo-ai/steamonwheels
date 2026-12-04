import { createFileRoute } from "@tanstack/react-router";
import { ResidentialPage } from "@/components/site/ResidentialPage";

export const Route = createFileRoute("/residential")({
  head: () => ({
    meta: [
      { title: "Residential Exterior Cleaning Huntersville, Davidson, Maiden & Lake Norman NC" },
      {
        name: "description",
        content:
          "Residential house washing, soft roof cleaning, deck, patio & driveway washing across Huntersville, Davidson, Maiden, Lincoln County, Mooresville & Lake Norman NC. (704) 516-9509.",
      },
      { name: "keywords", content: "Residential Pressure Washing Huntersville NC, House Washing Davidson NC, Residential Exterior Cleaning Maiden NC, Lincoln County House Washing, Mooresville NC" },
      { property: "og:title", content: "Residential Exterior Cleaning Huntersville, Davidson, Maiden & Lake Norman NC" },
      {
        property: "og:description",
        content:
          "Protect your home with gentle soft-wash exterior cleaning across Huntersville, Davidson, Maiden, Lincoln County, Mooresville & Lake Norman, NC.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/residential" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/residential" }],
  }),
  component: ResidentialRoute,
});

function ResidentialRoute() {
  return <ResidentialPage />;
}
