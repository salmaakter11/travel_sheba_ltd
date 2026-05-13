import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";   

const ExclusiveOffers = () => {
  return (
    <section className="section-gap">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-7 col-lg-7">
            <div className="section-title mx-auto text-center">
              <h4 className="title">Exclusive Offers</h4>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12">
            <Swiper
              modules={[Autoplay]}   
              spaceBetween={20}
              slidesPerView={3}
              loop={true}
              autoplay={{
                delay: 2000, 
                disableOnInteraction: false,
              }}
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                992: { slidesPerView: 3 },
              }}
              className="whySwiper-active"
            >
              {[
                "offer.jpg",
                "ads-2.png",
                "ads-3.avif",
                "ads-4.avif",
                "ads-2.png",
                "ads-3.avif",
              ].map((img, idx) => (
                <SwiperSlide key={idx}>
                  <img
                    src={`assets/images/travel-img/${img}`}
                    className="img-fluid"
                    alt="ads"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

      </div>
    </section>
  );
};
 
export default ExclusiveOffers;

