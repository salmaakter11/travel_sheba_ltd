import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";


const brandLogos = [
    {
        id: 1,
        image: "assets/images/travel-logo.png",
        alt: "Travel Logo",
    },
    {
        id: 2,
        image: "assets/images/travel-logo.png",
        alt: "Travel Logo",
    },
    {
        id: 3,
        image:
            "https://mg.monirsoft.com/_next/image?url=https%3A%2F%2Fmgapi.monirsoft.com%2Fstorage%2Flogo%2F1725969860.png&w=640&q=100",
        alt: "Monir group",
    },
    {
        id: 4,
        image: "assets/images/travel-logo.png",
        alt: "Travel Logo Duplicate",
    },
    {
        id: 5,
        image: "assets/images/travel-logo.png",
        alt: "Travel Logo Duplicate",
    },
    {
        id: 6,
        image: "assets/images/travel-logo.png",
        alt: "Amanot Travel Logo ",
    },
];

const BrandSwiper = () => {
    return (
        <>
            <section className="about-area-two about-bg-before">
                <div className=" container brand-swiper ">
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={30}
                        loop={true}
                        autoplay={{
                            delay: 2000,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            0: { slidesPerView: 2 },
                            320: { slidesPerView: 2 },
                            576: { slidesPerView: 3 },
                            768: { slidesPerView: 4 },
                            992: { slidesPerView: 5 },
                        }}
                    >
                        {brandLogos.map((logo) => (
                            <SwiperSlide key={logo.id}>
                                <img src={logo.image} alt={logo.alt} className="brand-logo" width={100} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>
        </>

    );
};

export default BrandSwiper;
