import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";


const testimonials = [
  {
    id: 1,
    name: "John Doe",
    designation: "Traveler",
    rating: 5,
    image: "assets/images/travel-img/testimonial.jpeg",
    text:
      "Lorem ipsum dolor sit amet consectetur. Et amet nulla in adipiscing. Donec tincidunt dui vel adipiscing sit turpis neque at cursus.",
    logo: "assets/images/travel-logo.png",
    date: "Jan 20, 2025",
  },
  {
    id: 2,
    name: "Sarah Smith",
    designation: "Traveler",
    rating: 5,
    image: "assets/images/travel-img/testimonial.jpeg",
    text:
      "Lorem ipsum dolor sit amet consectetur. Et amet nulla in adipiscing. Donec tincidunt dui vel adipiscing sit turpis neque at cursus.",
    logo: "assets/images/travel-logo.png",
    date: "Feb 10, 2025",
  },
  {
    id: 3,
    name: "Michael Lee",
    designation: "Traveler",
    rating: 5,
    image: "assets/images/travel-img/testimonial.jpeg",
    text:
      "Lorem ipsum dolor sit amet consectetur. Et amet nulla in adipiscing. Donec tincidunt dui vel adipiscing sit turpis neque at cursus.",
    logo: "assets/images/travel-logo.png",
    date: "Mar 15, 2025",
  },
];

const Testimonial = () => {
  return (
    <section className="testimonial-area-three position-relative top-padding">
      <div className="container">
        <div className="row justify-content-center position-relative">
          <div className="col-xl-7 col-lg-7">
            <div className="section-title mx-auto text-center">
              <span className="highlights fancy-font font-400">Testimonial</span>
              <h4 className="title">What People Have Said About Our Service</h4>
            </div>
          </div>
        </div>

        <div className="row g-4 align-items-center">
          <div className="col-xl-6 col-lg-6 col-md-6">
            <div className="img">
              <img
                src="assets/images/travel-img/review.webp"
                className="img-fluid"
                alt="testimonial"
              />
            </div>
          </div>

          <div className="col-xl-6 col-lg-6 col-md-6">
            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{ clickable: true }}
              loop={true}
              autoplay={{ delay: 4000 }}
              className="testimonialThree-active"
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="testimonial-card">
                    <div className="testimonial-header d-flex align-items-center">
                      <div className="user-img">
                        <img src={item.image} alt="user" />
                      </div>
                      <div className="user-info">
                        <p className="name">{item.name}</p>
                        <p className="designation">{item.designation}</p>
                      </div>
                    </div>

                    <div className="rattings">
                      {[...Array(item.rating)].map((_, i) => (
                        <i key={i} className="ri-star-fill"></i>
                      ))}
                    </div>

                    <div className="testimonial-body">
                      <p className="pera line-clamp-3">{item.text}</p>
                    </div>

                    <div className="testimonial-footer d-flex justify-content-between align-items-center">
                      <div className="logo">
                        <img src={item.logo} alt="logo" className="changeLogo" />
                      </div>
                      <p className="date">{item.date}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
