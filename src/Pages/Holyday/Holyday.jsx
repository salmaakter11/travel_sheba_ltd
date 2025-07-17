import React, { Suspense } from 'react';
import { Helmet, HelmetProvider } from '@dr.pogodin/react-helmet';

const HolydayTravel = React.lazy(() => import('./HolydayTravel'));

const Holyday = () => {
    return (
        <HelmetProvider>
            <div className="main">
                <Helmet>
                    <title>Holyday – Travel Sheba</title>
                    <meta name="description" content="Discover amazing holiday packages with Travel Sheba." />
                </Helmet>

                <Suspense fallback={<h3 className="text-center">Loading Holiday Travel...</h3>}>
                    <HolydayTravel />
                </Suspense>
            </div>
        </HelmetProvider>
    );
};

export default Holyday;
