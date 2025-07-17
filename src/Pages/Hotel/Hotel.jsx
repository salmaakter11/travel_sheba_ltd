import React, { Suspense } from 'react';
import { Helmet, HelmetProvider } from '@dr.pogodin/react-helmet';

const HotelSearch = React.lazy(() => import('./HotelSearch'));
const HotelResults = React.lazy(() => import('./HotelResults'));

const Hotel = () => {
    return (
        <HelmetProvider>
            <div className="main">
                <Helmet>
                    <title>Hotel – Find the Best Deals</title>
                    <meta name="description" content="Search and compare hotel prices to find the best deals." />
                </Helmet>

                <Suspense fallback={<h3 className="text-center">Loading Hotel Search...</h3>}>
                    <HotelSearch />
                </Suspense>

                <Suspense fallback={<h3 className="text-center">Loading Hotel ...</h3>}>
                    <HotelResults />
                </Suspense>
            </div>
        </HelmetProvider>
    );
};

export default Hotel;
