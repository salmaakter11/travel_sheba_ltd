import React, { Suspense } from "react";
import { Helmet, HelmetProvider } from "@dr.pogodin/react-helmet";

const HolydayDetailsSection = React.lazy(() => import("./HolydayDetailsSection"));

const HolydayDetails = () => {
  return (
    <HelmetProvider>
      <>
        <Helmet>
          <title>Holiday Details – Travel Sheba</title>
          <meta
            name="description"
            content="Explore detailed holiday packages with Travel Sheba."
          />
        </Helmet>

        <Suspense fallback={<h3 className="text-center">Loading Holiday Details...</h3>}>
          <HolydayDetailsSection />
        </Suspense>
      </>
    </HelmetProvider>
  );
};

export default HolydayDetails;
