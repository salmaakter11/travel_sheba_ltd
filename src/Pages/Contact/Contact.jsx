import React, { Suspense } from "react";
import { Helmet, HelmetProvider } from "@dr.pogodin/react-helmet";

const ContactSection = React.lazy(() => import("./ContactSection"));

const Contact = () => {
  return (
    <HelmetProvider>
      <>
        <Helmet>
          <title>Contact – Travel Sheba</title>
          <meta
            name="description"
            content="Contact Travel Sheba for bookings, inquiries, and support. Mukto Bangla Shopping Complex, Mirpur-1, Dhaka."
          />
        </Helmet>
        <Suspense fallback={<h3 className="text-center">Loading Contact ...</h3>}>
          <ContactSection />
        </Suspense>
      </>
    </HelmetProvider>
  );
};

export default Contact;
