import React, { Suspense } from "react";
import { Helmet, HelmetProvider } from "@dr.pogodin/react-helmet";

// Lazy load components
const AboutSection = React.lazy(() => import("./AboutSection"));
const BrandSwiper = React.lazy(() => import("./BrandSwiper"));
const Testimonial = React.lazy(() => import("./Testimonial"));

const About = () => {
  return (
    <HelmetProvider>
      <>
        <Helmet>
          <title>About Us – Travel Sheba</title>
          <meta
            name="description"
            content="Learn more about Travel Sheba, our mission, and what makes us the best travel solution provider."
          />
        </Helmet>

        <Suspense fallback={<h3 className="text-center">Loading About Section...</h3>}>
          <AboutSection />
        </Suspense>

        <Suspense fallback={<h3 className="text-center">Loading Brands...</h3>}>
          <BrandSwiper />
        </Suspense>

        <Suspense fallback={<h3 className="text-center">Loading Testimonials...</h3>}>
          <Testimonial />
        </Suspense>
      </>
    </HelmetProvider>
  );
};

export default About;
