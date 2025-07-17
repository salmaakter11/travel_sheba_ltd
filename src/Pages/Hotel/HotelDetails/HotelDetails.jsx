import React, { Suspense } from 'react';
import { Helmet, HelmetProvider } from '@dr.pogodin/react-helmet';


const HotelDetailsSection = React.lazy(() => import('./HotelDetailsSection'));

const HotelDetails = () => {
  return (
    <HelmetProvider>
      <div className="main">
        <Helmet>
          <title>Hotel Details – Travel Sheba</title>
          <meta
            name="description"
            content="Explore detailed information about our hotels at Travel Sheba."
          />
        </Helmet>

        <Suspense fallback={<h3 className="text-center">Loading Hotel Details...</h3>}>
          <HotelDetailsSection />
        </Suspense>
      </div>
    </HelmetProvider>
  );
};

export default HotelDetails;
