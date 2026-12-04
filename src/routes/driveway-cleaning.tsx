import { createFileRoute } from "@tanstack/react-router";
import { DrivewayCleaningPage } from "@/components/site/DrivewayCleaningPage";

export const Route = createFileRoute("/driveway-cleaning")({
  head: () => ({
    meta: [
      { title: "Driveway Power Washing & Clay Stain Removal | Huntersville, Davidson & Lincoln County NC" },
      {
        name: "description",
        content:
          "Affordable rotary driveway power washing erasing oil stains, tire marks & red clay across Huntersville, Davidson, Maiden, Lincoln County & Mooresville NC. Call (704) 516-9509.",
      },
      { name: "keywords", content: "Affordable Driveway Pressure Washing Huntersville NC, Driveway Cleaning Davidson NC, Driveway Washing Maiden NC, Lincoln County Driveway Cleaning" },
      { property: "og:title", content: "Driveway Power Washing & Clay Stain Removal | Huntersville, Davidson & Lincoln County NC" },
      {
        property: "og:description",
        content:
          "200°F hot water stain degreasing for driveways, concrete & asphalt. 15+ years experience. Call David Hudson: (704) 516-9509.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/services/driveway-cleaning" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/services/driveway-cleaning" }],
  }),
  component: DrivewayCleaningRoute,
});

function DrivewayCleaningRoute() {
  return <DrivewayCleaningPage />;
}
