"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";

export default function BrandsSlider() {
  const brands = [
    "/b1.webp",
    "/b2.webp",
    "/b3.webp",
    "/b9.webp",
    "/b5.webp",
    "/b6.webp",
    "/b7.webp",
    "/b10.webp",
    "/b8.webp",
  ];

  return (
    <div className="w-full py-10">
      <Swiper
        slidesPerView={3}
        spaceBetween={20}
        loop={true}
        freeMode={true}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        speed={5000}
        modules={[Autoplay, FreeMode]}
        className="mySwiper"
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        }}
      >
        {brands.map((logo, index) => (
          <SwiperSlide key={index}>
            <img
              src={logo}
              alt="brand logo"
              className="min-h-7 max-h-7 w-auto   "
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
