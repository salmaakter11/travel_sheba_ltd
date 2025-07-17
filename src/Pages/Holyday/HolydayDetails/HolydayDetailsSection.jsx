import HolydayBanner from "../HolydayBanner";

const HolydayDetailsSection = () => {
  return (
    <>

  <section className="breadcrumbs-area breadcrumb-bg">
    <div className="container">
      <h1 className="title wow fadeInUp" data-wow-delay="0.0s">
        Holiday Details
      </h1>
      <div className="breadcrumb-text">
        <nav
          aria-label="breadcrumb"
          className="breadcrumb-nav wow fadeInUp"
          data-wow-delay="0.1s"
        >
          <ul className="breadcrumb listing">
            <li className="breadcrumb-item single-list">
              <a href="index.html" className="single">
                Home
              </a>
            </li>
            <li className="breadcrumb-item single-list" aria-current="page">
              <a href="javascript:void(0)" className="single active">
                Holiday Details
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </section>
  <section className="mt-4">
    <div className="container ">
      {/* Hotel Images */}
      <div className="row">
        <div className="col-lg-8">
          {/* Destination details banner */}
          <HolydayBanner/>
          {/* / Destination details banner*/}
          {/* Hotel Name & Rating */}
          <div className=" justify-content-between  mt-2">
            <div>
              <h2>Experience the Largest Unbroken Sea Beach in the World</h2>
              <div className="rating">
                <i className="ri-star-s-fill" />
                <i className="ri-star-s-fill" />
                <i className="ri-star-s-fill" />
                <i className="ri-star-s-fill" />
                <i className="ri-star-s-fill" />
                <p className="pera">4.7 (20 Reviews)</p>
              </div>
            </div>
          </div>
          {/* Description */}
          <div className="mt-4">
            <h4>
              <i className="ri-map-pin-line" /> Cox's Bazar
              <p />
            </h4>
            <p>
              Cox's Bazar is a city, fishing port, and district headquarters
              located along the Bay of Bengal in South Eastern Bangladesh. Cox's
              Bazar Beach is known for its wide, uninterrupted shores, the beach
              in Cox's Bazar is sandy and has a gentle slope and is widely
              claimed to be the world’s longest natural sea beach. The beach’s
              unbroken shoreline stretches for 75 miles (120 kilometers)
              <a href="#">Read More</a>
            </p>
          </div>
          {/* Explore S t a r t */}
          {/* Tour Plan accordion*/}
          <div className="tour-details-content mt-3">
            <h4 className="title">Tour Plan</h4>
            <div className="destination-accordion">
              <div className="accordion" id="accordionPanelsStayOpenExample">
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingOne"
                  >
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseOne"
                      aria-expanded="true"
                      aria-controls="panelsStayOpen-collapseOne"
                    >
                      Ltinerary
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseOne"
                    className="accordion-collapse collapse show"
                    aria-labelledby="panelsStayOpen-headingOne"
                  >
                    <div className="accordion-body">
                      <div className="">
                        <p>
                          <em>
                            Cox's Bazar is a city, fishing port, and district
                            headquarters located along the Bay of Bengal in
                            South Eastern Bangladesh. Cox's Bazar Beach is known
                            for its wide, uninterrupted shores, the beach in
                            Cox's Bazar is sandy and has a gentle slope and is
                            widely claimed to be the world’s longest natural sea
                            beach. The beach’s unbroken shoreline stretches for
                            75 miles (120 kilometers) along. It is one of the
                            top tourist destination of Bangladesh.The golden
                            sands of the beach stretch endlessly, meeting the
                            crystal-clear waters of the Bay of Bengal. The
                            soothing sound of the waves and the salty breeze
                            create a tranquil atmosphere, perfect for a peaceful
                            walk along the shore. The sun often casts a golden
                            hue over the water, making it an ideal spot for
                            photos, especially during sunrise or sunset.
                          </em>
                        </p>
                        <p>
                          <strong>
                            <u>Day 1: Arrival in Cox's Bazar</u>
                          </strong>
                        </p>
                        <p>
                          Upon arrival at Cox's Bazar around 9 AM, meet your
                          tour coordinator or driver and transfer to the hotel.
                          Check-in and relax before embarking on your adventure.
                          Visit the Radiant Fish World, Bangladesh's largest sea
                          fish aquarium, to marvel at the diverse marine life.
                          Spend the afternoon exploring the beautiful beach,
                          taking photos, and shopping at the local Rakhain
                          Market. Indulge in delicious local cuisine for both
                          lunch and dinner at a nearby restaurant before
                          settling in for the night at your hotel in Cox's
                          Bazar.
                        </p>
                        <p>
                          <strong>
                            <u>Day 2: Exploring Cox's Bazar's Natural Beauty</u>
                          </strong>
                        </p>
                        <p>
                          Start your day with a hearty breakfast at
                          the&nbsp;hotel. Then, embark on a journey to{" "}
                          <strong>Himchari</strong>, a picturesque picnic spot
                          located about 18 kilometers south of Cox's Bazar.
                          Enjoy the breathtaking views of the world's largest
                          unbroken sea beach and explore the area famous for
                          picnics or film shooting. The road to Himchari offers
                          stunning scenery with the open sea on one side and
                          hills on the other. Next, visit{" "}
                          <strong>Inani Beach</strong>, a unique
                          18-kilometer-long beach known for its coral stones.
                          These sharp, black, and green coral stones are
                          especially prominent during the summer and rainy
                          seasons. Discover the hidden gem of Pathorkhani,
                          located in Jaliapalong, Inani Beach. Indulge in
                          delicious <strong>local cuisine</strong>
                          for both lunch and dinner at a nearby restaurant
                          before returning to your hotel for the night.
                        </p>
                        <p>
                          <strong>
                            <u>Day 3: Cultural Exploration and Departure</u>
                          </strong>
                        </p>
                        <p>
                          Enjoy breakfast at the&nbsp;hotel before embarking on
                          a journey to <strong>Ramu</strong>, a charming
                          Buddhist village located about 14-20 kilometers from
                          Cox's Bazar. Explore the village's rich cultural
                          heritage, including monasteries, khyangs, and pagodas
                          adorned with intricate carvings and statues of Buddha.
                          Enjoy a delicious lunch at a local restaurant before
                          proceeding to Cox's Bazar airport for your return
                          flight to Dhaka. Your unforgettable journey comes to
                          an end, filled with happy memories.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="PickupOpen-headingTwo">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#PickupOpen-collapseTwo"
                      aria-expanded="false"
                      aria-controls="PickupOpen-collapseTwo"
                    >
                      Pickup Note
                    </button>
                  </h2>
                  <div
                    id="PickupOpen-collapseTwo"
                    className="accordion-collapse collapse"
                    aria-labelledby="PickupOpen-headingTwo"
                  >
                    <div className="accordion-body">
                      <p>The Tour guide will pick you up</p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingThree"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseThree"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseThree"
                    >
                      Cancellation Policy
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseThree"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingThree"
                  >
                    <div className="accordion-body">
                      <div className="">
                        <p>
                          Your confirmation of the&nbsp;Holiday will ensure that
                          you have read the Cancellation Policy thoroughly and
                          accepted it.
                        </p>
                        <p>
                          15 days prior to the travel date - 50 % of total
                          holiday cost.
                        </p>
                        <p>
                          10 days prior to the travel date - 75 % of total
                          holiday cost.
                        </p>
                        <p>
                          05 days prior to the travel date &nbsp; - 100% of
                          holiday cost will be non-refundable.
                        </p>
                        <p>
                          ShareTrip convenience fee is non-refundable for online
                          purchases.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="TaxOpen-headingThree">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#TaxOpen-collapseThree"
                      aria-expanded="false"
                      aria-controls="TaxOpen-collapseThree"
                    >
                      Tax
                    </button>
                  </h2>
                  <div
                    id="TaxOpen-collapseThree"
                    className="accordion-collapse collapse"
                    aria-labelledby="TaxOpen-headingThree"
                  >
                    <div className="accordion-body">
                      <div className="">
                        <p>Tax is included</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* / Tour Plan accordion*/}
          {/*/ End of Explore */}
          {/* Map */}
          <div className="mt-4">
            <h4>Location</h4>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.9025898892716!2d90.38816957524013!3d23.7508929786625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c787c5d5c567%3A0x55d4e4e5ef8e5d2d!2sCox's+Bazar!5e0!3m2!1sen!2sbd!4v1625585001736!5m2!1sen!2sbd"
              width="100%"
              height={250}
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="tour-list-card date-travel-card mb-3 ">
            <h5>Plan Holiday, Your Way!</h5>
            <p>
              Plan your perfect getaway by customising the itinerary exactly to
              your preferences. Also let us know about your thoughts and we will
              suggest you the best vacation
            </p>
            <div className="mt-4">
              <a href="contact.html">
                {" "}
                <button className="btn-secondary-sm">Request Now </button>
              </a>
              <span>
                <a href="tel:01906-297808">
                  <i className="ri-phone-line" /> 01906-297808
                </a>
              </span>
            </div>
            <div className="footer bg-transparent mt-4">
              <h4 className="title">Free Cancellation</h4>
              <p className="pera">Up to 24 hours in advance</p>
            </div>
          </div>
          <div className="tour-list-card">
            <h4 className="title">More Tour</h4>
            <ul className="tour-listing">
              {/* Single */}
              <li className="list">
                <div className="package-img imgEffect4">
                  <a href="tour-details.html">
                    <img
                      src="assets/images/travel-img/coxs-bazar.jpg"
                      alt="img"
                    />
                  </a>
                </div>
                <div className="package-content">
                  <h4 className="area-name">
                    <a href="tour-details.html"> Samyan Bangkok</a>
                  </h4>
                  <div className="location">
                    <i className="ri-map-pin-line" />
                    <div className="name">Bangkok, Thailand</div>
                  </div>
                  <div className="price-review">
                    <div className="d-flex gap-10">
                      <p className="pera">৳ 4,540</p>
                    </div>
                    <div className="rating">
                      <i className="ri-star-s-fill" />
                      <p className="pera">4.7 (20 Reviews)</p>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
            <div className="text-center mt-10">
              <a href="/holiday" className="see-more-text">
                See More
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

    </>
  );
};
export default HolydayDetailsSection;
