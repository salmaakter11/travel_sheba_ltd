import DestinationBanner from "./DestinationBanner";

const HotelDetailsSection = () => {
    return (
        <>

            <section className="breadcrumbs-area breadcrumb-bg">
                <div className="container">
                    <h1 className="title wow fadeInUp" data-wow-delay="0.0s">
                        Hotel Details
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
                                        Hotel Details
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
                            <DestinationBanner />
                            {/* / Destination details banner*/}
                            {/* Hotel Name & Rating */}
                            <div className=" justify-content-between d-flex  mt-2">
                                <div>
                                    <h2>Seagull Hotel, Cox's Bazar</h2>
                                    <div className="rating">
                                        <i className="ri-star-s-fill" />
                                        <i className="ri-star-s-fill" />
                                        <i className="ri-star-s-fill" />
                                        <i className="ri-star-s-fill" />
                                        <i className="ri-star-s-fill" />
                                        <p className="pera">4.7 (20 Reviews)</p>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <p className="text-primary fw-bold">Starts From</p>
                                    <h4 className="text-primary">৳ 4,540</h4>
                                    <p className="text-muted">per night/room</p>
                                </div>
                            </div>
                            {/* Description */}
                            <div className="mt-4">
                                <h4>Description</h4>
                                <p>
                                    Facing the beachfront, Seagull Hotel Ltd offers 5-star
                                    accommodation in Cox’s Bazar and has an outdoor swimming pool,
                                    garden, and shared lounge. Among the facilities at this property
                                    are a kids’ club and room service, along with free WiFi throughout
                                    the property. The hotel has a terrace and a hot tub...
                                    <a href="#">Read More</a>
                                </p>
                            </div>
                            {/* Highlighted Facilities */}
                            <div className="mt-4">
                                <h4>Highlighted Facilities</h4>
                                <div className="d-flex flex-wrap gap-2 mt-3">
                                    <span className="badge bg-success p-3">🏊 Swimming pool</span>
                                    <span className="badge bg-success p-3">
                                        💆 Spa &amp; Wellness
                                    </span>
                                    <span className="badge bg-success p-3">🍹 Poolside Bar</span>
                                    <span className="badge bg-success p-3">🍽️ On-site gourmet</span>
                                    <span className="badge bg-success p-3">🌳 Private garden</span>
                                    <span className="badge bg-success p-3">🛁 Bathtub</span>
                                    <span className="badge bg-success p-3">
                                        🏞️ Outdoor Activities
                                    </span>
                                </div>
                            </div>
                            {/* Hotel Policy */}
                            <div className="mt-4">
                                <h4>Hotel Policy</h4>
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="p-3 border rounded">
                                            <p className="mb-1 text-muted">Check-in</p>
                                            <h5>02:00 PM</h5>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="p-3 border rounded">
                                            <p className="mb-1 text-muted">Check-out</p>
                                            <h5>11:00 AM</h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="container my-5">
                                <h2 className="mb-4">Hotel &amp; Room Facilities</h2>
                                <div className="row">
                                    <div className="col-md-4">
                                        <div className="card mb-3">
                                            <div className="card-body">
                                                <h5 className="card-title">Accessibility</h5>
                                                <ul>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Accessibility
                                                        features
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Wheelchair
                                                        Accessible
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Wheelchair
                                                        access to restaurant
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="card mb-3">
                                            <div className="card-body">
                                                <h5 className="card-title">Languages Spoken</h5>
                                                <ul>
                                                    <li>
                                                        <span className="facility-icon">✔</span>English
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Multi-language
                                                        staff
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="card mb-3">
                                            <div className="card-body">
                                                <h5 className="card-title">Meals</h5>
                                                <ul>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Coffee/tea for
                                                        guests
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Breakfast
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Café
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Restaurant
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="card mb-3">
                                            <div className="card-body">
                                                <h5 className="card-title">Internet</h5>
                                                <p>
                                                    <span className="facility-icon">✔</span>Free Wi-Fi
                                                </p>
                                            </div>
                                        </div>
                                        <div className="card mb-3">
                                            <div className="card-body">
                                                <h5 className="card-title">Rooms</h5>
                                                <ul>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Non-smoking
                                                        rooms
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Room service
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Fridge
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Cable TV
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Minibar
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Shower/Bathtub
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="card mb-3">
                                            <div className="card-body">
                                                <h5 className="card-title">Parking</h5>
                                                <p>
                                                    <span className="facility-icon">✔</span>Free parking
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="card mb-3">
                                            <div className="card-body">
                                                <h5 className="card-title">Services</h5>
                                                <ul>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Air conditioning
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Elevator/lift
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Smoke-free
                                                        property
                                                    </li>
                                                    <li>
                                                        <span className="facility-icon">✔</span>Doorman
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <h3 className="mt-4">Important - Please Note:</h3>
                                <table className="table table-bordered mt-3">
                                    <tbody>
                                        <tr>
                                            <th>Additional Facts:</th>
                                            <td>
                                                <ul>
                                                    <li>The number of restaurants in the hotel is 1</li>
                                                    <li>Check-in from 02:00 PM</li>
                                                    <li>Check-out until 11:00 AM</li>
                                                    <li>Reception Open Until 12:00 AM</li>
                                                </ul>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Payment accepted by the property</th>
                                            <td>
                                                <img
                                                    src="assets/images/travel-img/paynment-systtem.JPG"
                                                    alt="PayPal"
                                                />
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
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
                                    <h4 className="title">Free Counseling</h4>
                                    <p className="pera">Up to 24 hours in advance</p>
                                </div>
                            </div>
                            <div className="tour-list-card">
                                <h4 className="title">More Hotel</h4>
                                <ul className="tour-listing">
                                    {/* Single */}
                                    <li className="list">
                                        <div className="package-img imgEffect4">
                                            <a href="tour-details.html">
                                                <img
                                                    src="assets/images/travel-img/about-img.jpg"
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
                                    <a href="/hotel" className="see-more-text">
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
export default HotelDetailsSection;
