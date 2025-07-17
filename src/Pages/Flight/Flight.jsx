import React, { Suspense } from 'react';
import { Helmet, HelmetProvider } from '@dr.pogodin/react-helmet';


const FlightSearch = React.lazy(() => import('./FlightSearch'));
const FlightResults = React.lazy(() => import('./FlightResults'));
const ExclusiveOffers = React.lazy(() => import('./ExclusiveOffers'));

const Flight = () => {
    return (
        <HelmetProvider>
            <div className="main">
                <Helmet>
                    <title>Flight – Book Your Flights Easily</title>
                    <meta name="description" content="Find the best flights with ease on our platform." />
                </Helmet>

                <Suspense fallback={<h3 className="text-center">Loading Flight Search...</h3>}>
                    <FlightSearch />
                </Suspense>
                <Suspense fallback={<h3 className="text-center">Loading Flight Results...</h3>}>
                    <FlightResults />
                </Suspense>
                <Suspense fallback={<h3 className="text-center">Loading Exclusive Offers ...</h3>}>
                    <ExclusiveOffers />
                </Suspense>
            </div>
        </HelmetProvider>
    );
};

export default Flight;
