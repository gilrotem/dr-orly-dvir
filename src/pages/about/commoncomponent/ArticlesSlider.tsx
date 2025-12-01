import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

interface SlideItem {
  id: number;
  image: string;
}

const slides: SlideItem[] = [
  {
    id: 1,

    image: "/images/Articles-3.png",
  },
  {
    id: 2,
    image: "/images/Articles-2.png",
  },
  {
    id: 3,
    image: "/images/Articles-1.png",
  },
];

const ArticlesSlider: React.FC = () => {
  return (
    <div className="w-full mt-[40px] md:mt-[70px] mb-[40px] md:mb-[70px]" dir="rtl">
      {/* Title */}
      <h2 className="text-center noto-sans md:text-start leading-[60px]  text-[64px] md:text-[64px] lg:text-[96px] font-bold text-[#BC98FF] mb-8 md:mb-16 px-4 md:pr-8 lg:pr-16">
        כתבות והרצאות
      </h2>

      {/* Swiper Container with right padding */}

      {/* Swiper Container */}
      <div className="md:pr-8 lg:pr-16">
        <Swiper
          dir="rtl"
          slidesPerView={1}
          spaceBetween={20}
          centeredSlides={true}
          pagination={{ clickable: true }}
          breakpoints={{
            640: {
              slidesPerView: 1.4,
              spaceBetween: 30,
              centeredSlides: false,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 30,
              centeredSlides: false,
            },
            1024: {
              slidesPerView: 2.5,
              spaceBetween: 40,
              centeredSlides: false,
            },
            1900: {
              slidesPerView: 2.5,
              spaceBetween: 40,
              centeredSlides: false,
            },
          }}
          className="w-full max-w-[1900px] !py-12 !px-4"
        >
          {slides.map((item) => (
            <SwiperSlide key={item.id} className="px-2 py-2">
              <div className="overflow-hidden rounded-[5px] shadow-[0px_0px_30px_2px_rgba(0,0,0,0.1)]">
                <img
                  src={item.image}
                  alt="Article"
                  className="w-full h-[440px] object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ArticlesSlider;
