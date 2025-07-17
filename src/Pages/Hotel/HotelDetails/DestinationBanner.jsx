import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const images = [
  { id: 1, src: "assets/images/travel-img/hotel-details1.png" },
  { id: 2, src: "assets/images/travel-img/hotel-details2.png" },
  { id: 3, src: "assets/images/travel-img/hotel-details3.png" },
];

const DestinationBanner = () => {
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
        {images.map((item) => (
          <SwiperSlide key={item.id}>
            <img src={item.src} alt={`hotel-img-${item.id}`} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default DestinationBanner;
