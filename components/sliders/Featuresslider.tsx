"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Mousewheel, Autoplay, Thumbs } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function FeaturSlider() {
  return (
    <div className="w-full ">
      {/* Slider */}
      <div className="h-fit  overflow-hidden border  rounded-4xl">
        <Swiper
          direction="vertical"
          modules={[Navigation, Thumbs, Mousewheel, Autoplay]}
          slidesPerView={1}
          mousewheel={true}
          loop={true}
          autoplay={{
            delay: 2800,
            disableOnInteraction: false,
          }}
          // IMPORTANT: custom pagination element
          
          
          className="h-[300px] my-10 lg:my-0"
        >
         
          <SwiperSlide>
            <div className=" flex items-center justify-center  font-semibold ">
            <img src="/f1.png" alt="img" className="h-[300px] rounded-4xl w-full" style={{
          background: `linear-gradient(160deg,rgba(218, 218, 221, 1) -10%, rgba(108, 71, 255, 1) 100%)`
          
        }}/>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className=" flex items-center justify-center  font-semibold ">
            <img src="/f1.png" alt="img" className="h-[300px] rounded-4xl w-full" style={{
          background: `linear-gradient(160deg,rgba(218, 218, 221, 1) -10%, rgba(108, 71, 255, 1) 100%)`
          
        }}/>
            </div>
          </SwiperSlide>

       
        </Swiper>
      </div>

      
    </div>
  );
}
