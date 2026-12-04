import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { About } from "@/components/site/About";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { ServiceArea } from "@/components/site/ServiceArea";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
// import { Puppies } from "@/components/site/Puppies";
import { Partners } from "@/components/site/Partners";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pressure Washing Huntersville, Davidson, Maiden & Lake Norman NC | Steam On Wheels" },
      {
        name: "description",
        content:
          "Residential & commercial pressure washing, soft washing, house & roof cleaning in Huntersville, Davidson, Maiden, Lincoln County, Mooresville & Lake Norman NC. Free estimates: (704) 516-9509.",
      },
      { name: "keywords", content: "Pressure Washing Huntersville NC, Pressure Washing Davidson NC, Pressure Washing Maiden NC, Pressure Washing Lincoln County NC, Pressure Washing Mooresville NC, Pressure Washing Lake Norman NC, House Washing, Soft Washing, Roof Cleaning, Driveway Cleaning, Concrete Cleaning, Steam On Wheels LLC" },
      { property: "og:title", content: "Pressure Washing Huntersville, Davidson, Maiden & Lake Norman NC | Steam On Wheels" },
      {
        property: "og:description",
        content:
          "Residential & commercial pressure washing, soft washing, roof cleaning, house washing & concrete cleaning in Huntersville, Davidson, Maiden, Lincoln County, Mooresville & Lake Norman NC.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.steamonwheelsnc.com/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.steamonwheelsnc.com/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <Hero />
        <Partners />
        <About />
        <Services />
        {/* <Puppies /> */}
        <Process />
        <WhyChooseUs />
        <BeforeAfter />
        <Testimonials />
        <ServiceArea />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
