import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  useEffect(() => {
    const progressPath = document.querySelector(".progressParent path");
    const progressParent = document.querySelector(".progressParent");

    if (!progressPath || !progressParent) return;

    const pathLength = progressPath.getTotalLength();
    const offset = 50;

    progressPath.style.transition = "none";
    progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
    progressPath.style.strokeDashoffset = pathLength;
    progressPath.getBoundingClientRect(); // Trigger reflow
    progressPath.style.transition = "stroke-dashoffset 10ms linear";

    let ticking = false;

    const updateProgress = () => {
      const scroll = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = pathLength - (scroll * pathLength) / height;

      progressPath.style.strokeDashoffset = progress;

      if (scroll > offset) {
        progressParent.classList.add("rn-backto-top-active");
      } else {
        progressParent.classList.remove("rn-backto-top-active");
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    const scrollToTop = (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    progressParent.addEventListener("click", scrollToTop);

    return () => {
      window.removeEventListener("scroll", onScroll);
      progressParent.removeEventListener("click", scrollToTop);
    };
  }, []);

  return (
    <>
      {/* Footer Start */}
      <footer>
        <div className="footer-wrapper footer-bg">
          <div className="footer-area">
            <div className="container">
              <div className="row g-4 border-bottom pb-4">
                <div className="col-xl-4 col-lg-4 col-sm-6">
                  <div className="single-footer-caption">
                    <div className="logo">
                      <img src="assets/images/travel-logo.png" alt="Travel Sheba Logo" className="changeLogo" />
                    </div>
                    <ul className="mt-4">
                      <li><b>Trade License No :</b> </li>
                      <li><b>MoCAT Certificate No: </b>  </li>
                      <li><b>IATA No: </b> </li>
                    </ul>
                  </div>
                </div>

                <div className="col-xl-3 col-lg-4 col-sm-6">
                  <div className="single-footer-caption">
                    <h4 className="title">Office Address</h4>
                   <a  target="_blank" href="https://maps.app.goo.gl/5MLhDA6FB5qXYmzZA"><p >Dhaka Trade Centre, 11th Floor, Suite No (A), 99 Kazi Nazrul Islam Avenue, Kawran Bazar, Dhaka-1215, Bangladesh</p></a>
                    <ul className="listing">
                      <li>
                        <a href="tel:01906297808">
                          <i className="ri-phone-line"></i> 01906-297808
                        </a>
                      </li>
                      <li>
                        <a href="mailto:b2c.travelsheba@gmail.com">
                          <i className="ri-mail-line"></i> b2c.travelsheba@gmail.com
                        </a>
                      </li>
                      <li>
                        <a href="https://wa.me/message/GQW6J5FIQHUZI1" target="_blank" rel="noopener noreferrer">
                          <i className="ri-whatsapp-fill"></i> Message Us
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="d-flex mt-2 gap-1">
                    <div className="social">
                      <a href="https://www.facebook.com/TravelShebaLimited" target="_blank" rel="noopener noreferrer">
                        <img
                          src="assets/images/travel-img/facebook.png"
                          className="img-fluid"
                          width="30"
                          alt="Facebook"
                        /> 
                      </a>
                    </div>
                    <div className="social">
                      <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
                        <img
                          src="assets/images/travel-img/youtube.png"
                          className="img-fluid"
                          width="30"
                          alt="YouTube"
                        />
                      </a>
                    </div>
                    <div className="social">
                      <a href="https://x.com/" target="_blank" rel="noopener noreferrer">
                        <img
                          src="assets/images/travel-img/twitter.png"
                          className="img-fluid"
                          width="30"
                          alt="Twitter"
                        />
                      </a>
                    </div>
                    <div className="social">
                      <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                        <img
                          src="assets/images/travel-img/instagram.png"
                          className="img-fluid"
                          width="30"
                          alt="Instagram"
                        />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="col-xl-2 col-lg-4 col-sm-6">
                  <div className="single-footer-caption">
                    <h4 className="title">Useful Links</h4>
                    <ul className="listing">
                      <li>
                        <Link to="/about-us">About</Link>
                      </li>
                      <li>
                        <Link to="/flight">Flight</Link>
                      </li>
                      <li>
                        <Link to="/hotel">Hotel</Link>
                      </li>
                      <li>
                        <Link to="/holiday">Holidays</Link>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="col-xl-3 col-lg-4 col-sm-6">
                  <div className="single-footer-caption">
                    <h4 className="title">We Accept</h4>
                    <img className="img-fluid" src="assets/images/travel-img/paynment-systtem.JPG" alt="Payment Methods" />
                  </div>
                </div>
              </div>

              <div className="accreditations-section mt-4 mb-lg-2 border-bottom pb-4 text-center">
                <div className="row">
                  <div className="col-md-3 col-6">
                    <p className="accreditations-title">Accredited Member</p>
                    <img src="assets/images/travel-img/basis.svg" alt="BASIS" />
                    <img src="assets/images/travel-img/e-cab.svg" alt="e-CAB" />
                  </div>
                  <div className="col-md-2 col-6">
                    <p className="accreditations-title">Verified by</p>
                    <img src="assets/images/travel-img/comodo.svg" alt="Trusted Site" />
                  </div>
                  <div className="col-md-2 col-6">
                    <p className="accreditations-title">Our Partners</p>
                    <img src="assets/images/travel-img/google.svg" alt="Google" />
                  </div>
                  <div className="col-md-2 col-6">
                    <p className="accreditations-title">Authorized by</p>
                    <img src="assets/images/travel-img/iata.svg" alt="IATA" />
                  </div>
                  <div className="col-md-2 col-6">
                    <p className="accreditations-title">Certified By</p>
                    <img src="assets/images/travel-img/iso-certification.svg" alt="ISO" />
                  </div>
                </div>
              </div>

              <div className="footer-bottom-area">
                <div className="container">
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="d-flex justify-content-center align-items-center gap-2 flex-wrap text-center">
                        <p className="pera mb-0">
                          © <span className="current-year">{new Date().getFullYear()}</span> All rights reserved by{" "}
                          <a href="https://itsheba24.com/" target="_blank" rel="noopener noreferrer">
                            IT Sheba Limited
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scroll Up */}
              <div
                className="progressParent"
                id="back-top"
                role="button"
                aria-label="Scroll to top"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
              >
                <svg className="backCircle svg-inner" width="100%" height="100%" viewBox="-1 -1 102 102">
                  <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
                </svg>
              </div>

              <div className="search-overlay"></div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
