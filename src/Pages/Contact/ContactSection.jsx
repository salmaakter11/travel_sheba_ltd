import React from "react";
import { Link } from "react-router-dom";

const ContactSection = () => {
  return (
    <>
      {/* Breadcrumbs Start */}
      <section className="breadcrumbs-area breadcrumb-bg">
        <div className="container">
          <h1 className="title wow fadeInUp" data-wow-delay="0.0s">Contact</h1>
          <div className="breadcrumb-text">
            <nav aria-label="breadcrumb" className="breadcrumb-nav wow fadeInUp" data-wow-delay="0.1s">
              <ul className="breadcrumb listing">
                <li className="breadcrumb-item single-list">
                  <Link to="/" className="single">Home</Link>
                </li>
                <li className="breadcrumb-item single-list" aria-current="page">
                  <span className="single active">Contact</span>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </section>
      {/* End Breadcrumbs */}

      {/* Contact Area Start */}
      <section
        className="contact-area section-padding2"
        style={{
          backgroundImage: "url(assets/images/travel-img/map-bg.jpg)"
        }}
      >
        <div className="position-relative contact-bg-before">
          <div className="container">
            <div className="row justify-content-center">
              {/* Left: Contact Form */}
              <div className="col-xl-6 col-lg-9">
                <div className="contact-card">
                  <h4 className="contact-heading">Ready to Get Started?</h4>
                  <form method="post" className="contact-form">
                    <div className="row g-4">
                      <div className="col-sm-6">
                        <input className="custom-form" type="text" placeholder="Enter your name" />
                      </div>
                      <div className="col-sm-6">
                        <input className="custom-form" type="text" placeholder="Enter your email" />
                      </div>
                      <div className="col-sm-6">
                        <input className="custom-form" type="text" placeholder="Your Phone" />
                      </div>
                      <div className="col-sm-6">
                        <input className="custom-form" type="text" placeholder="Select subject" />
                      </div>
                      <div className="col-sm-12">
                        <textarea
                          className="custom-form-textarea"
                          rows="3"
                          placeholder="Enter your message..."
                        ></textarea>
                      </div>
                    </div>
                    <div className="mt-40">
                      <button type="submit" className="send-btn">Send Message</button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Right: Contact Info */}
              <div className="col-xl-6 col-lg-9">
                <div className="text-center mt-5">
                  <img
                    src="assets/images/travel-img/contact.png"
                    className="img-fluid"
                    alt="Contact"
                  />
                </div>
                <div className="contact-card">
                  <div className="contact-info">
                    <a target="_blank" href="https://maps.app.goo.gl/5MLhDA6FB5qXYmzZA">
                      <h5>
                        Dhaka Trade Centre, 11th Floor, Suite No (A), 99 Kazi Nazrul Islam Avenue, Kawran Bazar, Dhaka-1215, Bangladesh
                      </h5>
                    </a>
                  </div>

                  <div className="contact-section">
                    <div className="circle-primary-sm">
                      <i className="ri-mail-line"></i>
                    </div>
                    <div className="info">
                      <p className="pera">Email Anytime</p>
                      <h5 className="title">
                        <a href="mailto:b2c.travelsheba@gmail.com">b2c.travelsheba@gmail.com</a>
                      </h5>
                    </div>
                  </div>

                  <div className="contact-section">
                    <div className="circle-primary-sm">
                      <i className="ri-phone-line"></i>
                    </div>
                    <div className="info">
                      <p className="pera">Call Anytime</p>
                      <h5 className="title">
                        <a href="tel:+01906-297808">01906-297808</a>
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Contact Area */}

      {/* Google Map */}
      <iframe
        className="map-frame"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4493.486733847481!2d90.3925862!3d23.752744399999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b938f95b8afd%3A0xa95affda34482df6!2sDhaka%20Trade%20Centre!5e1!3m2!1sen!2sbd!4v1768466451712!5m2!1sen!2sbd"
        height="500"
        style={{ border: "15px", width: "100%" }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Google Map"
      ></iframe>

      {/* End Map */}
    </>
  );
};

export default ContactSection;
