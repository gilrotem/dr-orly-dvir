import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const BooksSection = () => {
  const books = [
    {
      id: 1,
      img: "/images/swiper-three.png",
    },
    {
      id: 2,
      img: "/images/swiper-two.png",
    },
    {
      id: 3,
      img: "/images/swiper-one.png",
    },
    {
      id: 4,
      img: "/images/swiper-two.png",
    },
  ];
  return (
    <section className="w-full" dir="rtl">
      {/* Section Title */}
      <h2
        className="text-center noto-sans md:text-start text-[#BC98FF] lg:text-[136px] md:text-[100px] 
        sm:text-[80px] 
        text-[64px] font-bold  mb-[40px] "
      >
        ספרים
      </h2>

      {/* Swiper */}
      <div className=" mx-auto ">
        <Swiper
          dir="rtl"
          pagination={{ clickable: true }}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1.3 },
            640: { slidesPerView: 1.5 },
            768: { slidesPerView: 2.5 },
            1024: { slidesPerView: 3 },
          }}
        >
          {books.map((book) => (
            <SwiperSlide key={book.id}>
              <div className="">
                {/* Card Image */}
                <img src={book.img} className="w-full h-[440px] object-cover rounded-[5px]" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* TEXT BELOW ENTIRE SWIPER */}
        <div className="mt-[20px] lg:mt-[48px]  text-start lg:max-w-[750px] md:max-w-[750px]  sm:max-w-[500px] max-w-[325px] mx-auto">
          <h3 className="lg:text-[42px] md:text-[35px] sm:text-[25px] text-[20px] text-[#191927] noto-sans font-semibold">
            שלוש הנסיכות והאיש החביב
          </h3>
          <p className="lg:text-[26px] md:text-[20px] sm:text-[18px] text-[16px] text-[#191927] noto-sans font-semibold">
            אמציה הוצאת ספרים, אבן יהודה (2017)
          </p>
          <p className="text-[#191927] lg:text-[26px] text-[16px] leading-relaxed noto-sans font-regular">
           <span className="text-[#191927] font-bold lg:text-[26px] text-[16px]">שלוש הנסיכות והאיש הנדיר </span> מספר בחרוזים, בהומור ובשפה קולחת על האיש
            הנדיר, שחולם להקים משפחה אחרת. בעזרת שתי נשים הוא מגשים את חלום
            האבהות שלו ויוצר לעצמו משפחה נפלאה, אבא ושלוש בנות.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BooksSection;
