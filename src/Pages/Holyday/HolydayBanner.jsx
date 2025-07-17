import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const bannerImages = [
  { id: 1, src: "assets/images/travel-img/tour1.jpg"},
  { id: 2, src: "assets/images/travel-img/coxs-bazar.jpg"},
  { id: 3, src: "assets/images/travel-img/water.jpg"},
];

const HolydayBanner = () => {
  return (
    <div className="destination-details-banner o-hidden radius-12">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        className="destinationSwiper-active"
        loop={true}
        pagination={{ clickable: true }}
        navigation={true}
        autoplay={{ delay: 3000 }}
        spaceBetween={10}
        slidesPerView={1}
      >
        {bannerImages.map((image) => (
          <SwiperSlide key={image.id}>
            <img src={image.src} alt="img" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HolydayBanner;
