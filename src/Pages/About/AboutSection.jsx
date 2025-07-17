import React from "react";
import BrandSwiper from "./BrandSwiper";
import Testimonial from "./Testimonial";

const AboutSection = () => {
    return (
        <>
        <section className="about-area-two about-bg-before section-padding2">
            <div className="container">
                <div className="row align-items-center position-relative">
                    <div className="col-lg-5">
                        <div className="section-title mx-526 mb-30">
                            <span className="highlights">about us</span>
                            <h4 className="title">Experience The World With Our Company</h4>
                            <p className="pera">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
                                eius pariatur reprehenderit fugiat ad odio.
                            </p>
                            <p className="pera">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro,
                                provident facilis. Veritatis nesciunt enim voluptate, temporibus
                                iure ut earum atque consequatur ipsum culpa sequi eos laudantium
                                accusamus laborum possimus repellendus!
                            </p>
                            <div className="about-imp-link mt-40 d-flex align-items-start">
                                <div className="icon">
                                    <i className="ri-user-line"></i>
                                </div>
                                <div className="content">
                                    <p className="pera font-16">
                                        <span className="font-700">2,500</span> People Booked Tomorrow
                                        Land Event in the Last 24 hours
                                    </p>
                                </div>
                            </div>

                            <div className="section-button mt-27 d-inline-block">
                                <a href="about-us.html" className="btn-primary-icon-sm radius-20">
                                    <p className="pera mt-0">Learn More</p>
                                    <i className="ri-arrow-right-up-line"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <img
                            src="assets/images/travel-img/about-img.jpg"
                            className="img-fluid"
                            alt="About Us"
                        />
                    </div>
                </div>
            </div>
        </section>
       
        </>
    );
};

export default AboutSection;
