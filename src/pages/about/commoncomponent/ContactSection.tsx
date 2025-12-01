const ContactSection = () => {
  return (
    <section className="relative w-full min-h-screen pt-24 pb-0 flex flex-col items-center justify-between">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/bg-red.png"
          alt="background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Contact Form */}
      <div className="w-full px-4 md:px-[40px]  flex justify-center mt-10">
        <div className="max-w-md w-full text-center" dir="rtl">
          <h2 className="noto-sans font-semibold text-[#191927] text-[38px] mb-8">
            צרו קשר
          </h2>

          <form className="flex flex-col gap-4">
            <input
              placeholder="שם פרטי ושם משפחה"
              className="w-full h-[54px] bg-[#FFFFFF] noto-sans font-extralight color-[#9B9BAE] px-[22px] py-[12px] rounded-[5px] border-[1.6px] border-[#4D4D651A] shadow-[0px_0px_12px_1.6px_#00000008] focus:outline-none"
            />
            <input
              placeholder="טלפון"
              className="w-full h-[54px] bg-[#FFFFFF] noto-sans font-extralight color-[#9B9BAE] px-[22px] py-[12px] rounded-[5px] border-[1.6px] border-[#4D4D651A] shadow-[0px_0px_12px_1.6px_#00000008] focus:outline-none"
            />
            <input
              placeholder="כתובת מייל"
              className="w-full h-[54px] bg-[#FFFFFF] noto-sans font-extralight color-[#9B9BAE] px-[22px] py-[12px] rounded-[5px] border-[1.6px] border-[#4D4D651A] shadow-[0px_0px_12px_1.6px_#00000008] focus:outline-none"
            />
            <textarea
              rows={6}
              placeholder="איך אוכל לעזור לך?"
              className="w-full bg-[#FFFFFF] noto-sans font-extralight color-[#9B9BAE] px-[22px] py-[12px] rounded-[5px] border-[1.6px] border-[#4D4D651A] shadow-[0px_0px_12px_1.6px_#00000008] focus:outline-none"
            ></textarea>

            <div
              className="w-full text-center md:text-left md:rtl:!text-left"
              dir="ltr"
            >
              <button className="mx-auto md:mx-0 px-[40px] py-[9px] text-[23px] noto-sans font-regular border border-[#191927] text[#191927] rounded-full">
                שלח
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Footer */}

      <footer
        className="w-full bg-[#F9EAEA33] shadow-[0px_0px_30px_5px_#0000001A] backdrop-blur-[50px]
        mt-16 py-8 text-center text-gray-700"
        dir="rtl"
      >
        <div className="flex flex-col items-center gap-[47px] text-gray-700">
          {/* Navigation Links */}
          <div className="flex flex-col md:flex-row lg:gap-[40px] md:gap-[40px] sm:gap-[20px] text-[22px] text-[#000000] noto-sans font-regular">
            <a href="#" className="hover:underline">
              בית
            </a>
            <a href="#" className="hover:underline">
              עשייה
            </a>
            <a href="#" className="hover:underline">
              צור קשר
            </a>
            <a href="#" className="hover:underline">
              הרצאות וסדנאות
            </a>
            <a href="#" className="hover:underline">
              עדויות
            </a>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col md:flex-row items-center gap-1 md:gap-4 text-sm">
            <div className="text-[22px] text-[#000000] noto-sans font-regular">
              נייד: 0508528986
            </div>
            <a
              href="mailto:ory@hevruta.org.il"
              className=" underline text-[18px] text-[#000000] noto-sans font-regular"
            >
              מייל: ory@hevruta.org.il
            </a>
          </div>

          {/* MOBILE VERSION (0–768px) */}
          <div
            className="flex md:hidden flex-col items-center text-sm mt-2"
            dir="rtl"
          >
            <span className="text-[16px] text-[#000000] noto-sans font-regular">
              עוצב ע"י יותם שוקרון (2025)
            </span>

            <a
              href="#"
              className="hover:underline text-[16px] text-[#000000] noto-sans font-regular mt-1"
            >
              www.yotam-s.com
            </a>
          </div>

          {/* DESKTOP VERSION (768px+) */}
          <div className="hidden md:flex flex-row items-center gap-1 md:gap-8 text-sm mt-2">
            <span className="text-[16px] text-[#000000] noto-sans font-regular">
              עוצב ע"י יותם שוקרון
            </span>

            <span className="text-[16px] text-[#000000] noto-sans font-regular">
              2025
            </span>

            <a
              href="#"
              className="hover:underline text-[16px] text-[#000000] noto-sans font-regular"
            >
              www.yotam-s.com
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default ContactSection;
