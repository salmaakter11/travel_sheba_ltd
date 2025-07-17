import React, { useState } from "react";
import PriceRange from "../PriseRange/PriseRange";

const HolydayTravel = () => {
    const [activeTab, setActiveTab] = useState("domestic");

    const domesticTours = [
        { imgSrc: "assets/images/travel-img/packege1.png", price: "BDT 4,400 – 2 day", location: "London" },
        { imgSrc: "assets/images/travel-img/packege2.avif", price: "BDT 4,400 – 2 day", location: "Bangkok" },
        { imgSrc: "assets/images/travel-img/packege3.avif", price: "BDT 4,400 – 2 day", location: "Kuala Lumpur" },
        { imgSrc: "assets/images/travel-img/packege3.avif", price: "BDT 4,400 – 2 day", location: "Kuala Lumpur" },
        { imgSrc: "assets/images/travel-img/packege4.png", price: "BDT 4,400 – 2 day", location: "Kuala Lumpur" },
        { imgSrc: "assets/images/travel-img/packege1.png", price: "BDT 4,400 – 2 day", location: "Manila" },
    ];

    const internationalTours = [
        { imgSrc: "assets/images/travel-img/packege2.avif", price: "BDT 4,400 – 2 day", location: "Bangkok" },
        { imgSrc: "assets/images/travel-img/packege3.avif", price: "BDT 4,400 – 2 day", location: "Singapore" },
        { imgSrc: "assets/images/travel-img/packege4.png", price: "BDT 4,400 – 2 day", location: "Dubai" },
        { imgSrc: "assets/images/travel-img/packege1.png", price: "BDT 4,400 – 2 day", location: "London" },
        { imgSrc: "assets/images/travel-img/packege3.avif", price: "BDT 4,400 – 2 day", location: "Singapore" },
        { imgSrc: "assets/images/travel-img/packege4.png", price: "BDT 4,400 – 2 day", location: "Dubai" },
        { imgSrc: "assets/images/travel-img/packege1.png", price: "BDT 4,400 – 2 day", location: "London" },
    ];

    return (
        <>

            {/* Breadcrumbs S t a r t */}
            <section
                className="breadcrumbs-area breadcrumbs-bg"
                style={{ backgroundImage: "url(assets/images/travel-img/holyday-bg.png)" }}
            >
                <div className="container">
                    <h1 className="title wow fadeInUp text-white" data-wow-delay="0.0s">
                        Find Travel{" "}
                    </h1>
                    <div className="breadcrumb-text">
                        <nav
                            aria-label="breadcrumb"
                            className="breadcrumb-nav wow fadeInUp"
                            data-wow-delay="0.1s"
                        >
                            <ul className="breadcrumb listing">
                                <li className="breadcrumb-item single-list" aria-current="page">
                                    <a href="" className="single  text-white">
                                        Trip Search Result
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </section>
            {/*/ End-of Breadcrumbs*/}



            <section className="tour-list-section section-padding2">
                <div className="container">
                    <div className="row g-4">
                        {/* Left Sidebar */}
                        <div className="col-xl-4">
                            <div className="search-filter-section">
                                <div className="heading">
                                    <h4 className="title">Price Range</h4>
                                </div>
                                <div className="price-range-slider">
                                    <PriceRange />
                                </div>

                                <div className="heading mt-4">
                                    <h4 className="title">Hotel Rating</h4>
                                </div>
                                <div className="ratting-section">
                                    {[1, 2, 3, 4, 5].map((rating) => (
                                        <div className="ratting-checkbox" key={rating}>
                                            <input type="checkbox" id={`rating-${rating}`} />
                                            <div>
                                                <span>
                                                    {[...Array(rating)].map((_, i) => (
                                                        <svg key={i} xmlns="http://www.w3.org/2000/svg" width={14} height={13} fill="none" viewBox="0 0 14 13">
                                                            <path
                                                                d="M6.09749 0.891366C6.45972 0.132244 7.54028 0.132244 7.90251 0.891366L9.07038 3.33882C9.21616 3.64433 9.5066 3.85534 9.84221 3.89958L12.5308 4.25399C13.3647 4.36391 13.6986 5.39158 13.0885 5.97067L11.1218 7.83768C10.8763 8.07073 10.7653 8.41217 10.827 8.74502L11.3207 11.4115C11.4739 12.2386 10.5997 12.8737 9.86041 12.4725L7.47702 11.1789C7.1795 11.0174 6.8205 11.0174 6.52298 11.1789L4.13959 12.4725C3.40033 12.8737 2.52614 12.2386 2.67929 11.4115L3.17304 8.74502C3.23467 8.41217 3.12373 8.07073 2.87823 7.83768L0.911452 5.97067C0.301421 5.39158 0.635332 4.36391 1.46924 4.25399L4.15779 3.89958C4.4934 3.85534 4.78384 3.64433 4.92962 3.33882L6.09749 0.891366Z"
                                                                fill="#FFB400"
                                                            />
                                                        </svg>
                                                    ))}
                                                    {rating}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="heading mt-4">
                                    <h4 className="title">Languages</h4>
                                </div>
                                <div className="offer-list">
                                    {["English", "Spanish", "French", "Bangla"].map((lang, idx) => (
                                        <div className="d-flex align-items-center gap-12 mb-12" key={idx}>
                                            <label className="checkbox-label">
                                                <input className="checkbox-style" type="checkbox" name="lang" />
                                                <span className="checkmark-style" />
                                            </label>
                                            <div className="content">
                                                <p className="pera">{lang}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Content */}
                        <div className="col-xl-8">
                            <div className="showing-result d-flex justify-content-between align-items-center mb-4">
                                <h5 className="title">Showing 6 of 10 Results</h5>
                                <div className="sorting-dropdown">
                                    <select className="select2">
                                        <option value="popular"> Sort by Popular</option>
                                        <option value="low">Price low to high</option>
                                        <option value="high">Price high to low</option>
                                        <option value="new">Sort by Newest</option>
                                    </select>
                                </div>
                            </div>

                            <ul className="nav nav-pills package-pills mb-4" role="tablist">
                                <li className="nav-item package-item" role="presentation">
                                    <button
                                        className={`nav-link package-nav ${activeTab === "domestic" ? "active" : ""}`}
                                        onClick={() => setActiveTab("domestic")}
                                        type="button"
                                        role="tab"
                                    >
                                        Domestic
                                    </button>
                                </li>
                                <li className="nav-item package-item" role="presentation">
                                    <button
                                        className={`nav-link package-nav ${activeTab === "international" ? "active" : ""}`}
                                        onClick={() => setActiveTab("international")}
                                        type="button"
                                        role="tab"
                                    >
                                        International
                                    </button>
                                </li>
                            </ul>

                            <div className="tab-content">
                                {activeTab === "domestic" && (
                                    <div className="tab-pane fade show active" role="tabpanel">
                                        <div className="row g-4">
                                            {domesticTours.map((tour, index) => (
                                                <TourCard key={index} {...tour} />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {activeTab === "international" && (
                                    <div className="tab-pane fade show active" role="tabpanel">
                                        <div className="row g-4">
                                            {internationalTours.map((tour, index) => (
                                                <TourCard key={index} {...tour} />
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="row mt-4">
                                <div className="col-12 text-center">
                                    <div className="section-button d-inline-block">
                                        <a href="/">
                                            <div className="btn-primary-icon-sm">
                                                <i className="ri-loader-2-line" />
                                                <p className="pera">Loading</p>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

// Reusable Tour Card
const TourCard = ({ imgSrc, price, location }) => (
    <div className="col-xl-4 col-lg-4 col-sm-6">
        <a href="/tour-details" className="destination-banner-two h-calc">
            <img src={imgSrc} alt="travel-img" />
            <div className="destination-content-two">
                <div className="ratting-badge">
                    <span>{price}</span>
                </div>
                <div className="destination-info-two">
                    <div className="destination-name">
                        <p className="pera">
                            <i className="ri-map-pin-line" /> {location}
                        </p>
                    </div>
                    <div className="button-section">
                        <div className="arrow">
                            <i className="ri-arrow-right-line" />
                        </div>
                    </div>
                </div>
            </div>
        </a>
    </div>
);

export default HolydayTravel;
