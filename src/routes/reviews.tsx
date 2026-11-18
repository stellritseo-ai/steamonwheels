import { createFileRoute } from "@tanstack/react-router";
import { ReviewsPage } from "@/components/site/ReviewsPage";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Steam On Wheels Reviews | Best Pressure Washing Denver, Lake Norman & Lake Hickory NC" },
      {
        name: "description",
        content:
          "Read 15 verified 5-star customer reviews for Steam On Wheels in Denver, Lake Norman & Lake Hickory, NC. See why homeowners & businesses trust David Hudson. Call (704) 516-9509.",
      },
      { name: "keywords", content: "Steam On Wheels Reviews, Best Pressure Washing Company Denver NC, Pressure Washer Reviews Lake Norman, Lake Hickory Pressure Washing Reviews" },
      { property: "og:title", content: "Steam On Wheels Reviews | Best Pressure Washing Denver, Lake Norman & Lake Hickory NC" },
      {
        property: "og:description",
        content:
          "100% 5-star rating for pressure washing, soft roof cleaning, siding wash & painting in Denver, Lake Norman & Lake Hickory, NC. Call (704) 516-9509.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://steamonwheelsnc.com/reviews" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://steamonwheelsnc.com/reviews" }],
  }),
  component: ReviewsRoute,
});

function ReviewsRoute() {
  return <ReviewsPage />;
}
