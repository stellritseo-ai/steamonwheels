import { createFileRoute } from "@tanstack/react-router";
import { ReviewsPage } from "@/components/site/ReviewsPage";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Customer Reviews | Steam On Wheels Pressure Washing Huntersville, Davidson & Lake Norman" },
      {
        name: "description",
        content:
          "Read verified customer reviews for Steam On Wheels LLC across Huntersville, Davidson, Maiden, Lincoln County, Mooresville & Lake Norman, NC. Call (704) 516-9509.",
      },
      { name: "keywords", content: "Steam On Wheels Reviews, Best Pressure Washing Company Denver NC, Pressure Washer Reviews Lake Norman, Lake Hickory Pressure Washing Reviews" },
      { property: "og:title", content: "Steam On Wheels Reviews | Best Pressure Washing Denver, Lake Norman & Lake Hickory NC" },
      {
        property: "og:description",
        content:
          "100% 5-star rating for pressure washing, soft roof cleaning, siding wash & painting in Denver, Lake Norman & Lake Hickory, NC. Call (704) 516-9509.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/reviews" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/reviews" }],
  }),
  component: ReviewsRoute,
});

function ReviewsRoute() {
  return <ReviewsPage />;
}
