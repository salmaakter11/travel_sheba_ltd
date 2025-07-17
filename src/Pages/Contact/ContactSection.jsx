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
          backgroundImage: "url(https://www.aoisqatar.com/wp-content/uploads/2019/01/map-bg.jpg)"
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
                    <h5>
                      Mukto Bangla Shopping Complex, 4th Floor, Suite no:(13-17), Mirpur-1, Dhaka-1216
                    </h5>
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
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.5585020758936!2d90.35038727605219!3d23.798731086917705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c12e29750a05%3A0x4e853a962504f07a!2z4Kaf4KeN4Kaw4Ka-4Kat4KeH4KayIOCmtuCnh-CmrOCmviDgpqbgpqQg4KaV4Kau!5e0!3m2!1sbn!2sro!4v1741242254725!5m2!1sbn!2sro"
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
