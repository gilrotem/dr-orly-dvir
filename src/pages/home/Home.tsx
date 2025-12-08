import { useEffect, useState } from "react";
import "./Home.css";
import { HiMenu, HiX } from "react-icons/hi";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import ContactPopup from "../Contact/Contact";
import { Link } from "react-router-dom";

interface Book {
  id: number;
  title: string;
  year: string;
  description: string;
  image: {
    url: string;
  };
}

export interface SlideSection {
  year: string;
  label: string;
  details: string;
}

export interface SlideItem {
  id: number;
  buttonText: string;
  sections: SlideSection[];
}

const slides: SlideItem[] = [
  {
    id: 1,

    buttonText: "רקע תעסוקתי",
    sections: [
      {
        year: "2010-ואילך:",
        label: "",
        details:
          ' מפתחת תכניות הכשרה עבור האגף החוץ ביתי לילדים ונוער, חסות הנוער והשירות לאומנה - ביה"ס המרכזי להכשרת עובדים לשירותי הרווחה, משרד הרווחה והביטחון החברת',
      },
      {
        year: "2011- ואילך:",
        label: "",
        details:
          'עבור האגף החוץ ביתי לילדים ונוער, חסות הנוער והשירות לאומנה - ביה"ס מרכזי להכשרת עובדים לשירותי הרווחה, משרד הרווחה והביטחון החברתי',
      },
      {
        year: "2022- ואילך:",
        label: "מנחה סדנאות להתמודדות",
        details:
          "עם מצבי חירום ולפיתוח חוסן, לעובדים במשרדי הממשלה; מדריכת ומנחה במכון חרוב; מרצה באוניברסיטה הפתוחה",
      },
      {
        year: "2015–יוני 2022: ",
        label: "מנהלת המחלקה לשירותים חברתיים",
        details:
          "יועצת ראש הרשות לשוויון מגדרי ומעמד האישה, חברת דירקטוריון בתאגיד העירוני, ומנהלת מכלול אוכלוסייה בחירום – מועצה מקומית זכרון יעקוב",
      },
      {
        year: "2007-2016:",
        label: "חברת צוות בכיר בוועדות",
        details:
          "לפיתוח שירותים מסגרות ותכניות לאוכלוסיות קצה במשרד הרווחה ולייעוץ בתחומי תוכן של ילדים ונוער בסיכון ברמה הארצית, השרות לילד ולנוער משרד הרווחה והביטחון החברתי",
      },
      {
        year: "1994-2010:",
        label: "מנהלת רשת פנימיות לילדים",
        details:
          "ולנוער בסיכון, חברת ד.י.ש פנימיות ובתי ספר לילדים ונוער בסיכון, בתחומים של הדרכה ופיתוח צוותים, ייזום תכניות חדשניות לאוכלוסיות קצה, יצירת שותפויות והדרכה בתוכניות ברמה מקומית וארצית",
      },
    ],
  },
  {
    id: 2,
    buttonText: "השכלה",
    sections: [
      {
        year: "2010-ואילך",
        label: "מטפלת בקליניקה פרטית",
        details:
          "ספק מורשה של משרד הביטחון והמוסד לביטוח לאומי, מדריכת צוותי פיקוח, ניהול וטיפול.",
      },
      {
        year: "2011-ואילך",
        label: "מפתחת תכניות הכשרה",
        details:
          'עבור האגף החוץ ביתי לילדים ונוער, חסות הנוער והשירות לאומנה - ביה"ס מרכזי להכשרת עובדים לשירותי הרווחה, משרד הרווחה והביטחון החברתי',
      },
      {
        year: "2022-ואילך",
        label: "מנחה סדנאות להתמודדות",
        details:
          "עם מצבי חירום ולפיתוח חוסן, לעובדים במשרדי הממשלה; מדריכת ומנחה במכון חרוב; מרצה באוניברסיטה הפתוחה",
      },
      {
        year: "2015–יוני 2022",
        label: "מנהלת המחלקה לשירותים חברתיים",
        details:
          "יועצת ראש הרשות לשוויון מגדרי ומעמד האישה, חברת דירקטוריון בתאגיד העירוני, ומנהלת מכלול אוכלוסייה בחירום – מועצה מקומית זכרון יעקוב",
      },
      {
        year: "2007-2016",
        label: "חברת צוות בכיר בוועדות",
        details:
          "לפיתוח שירותים מסגרות ותכניות לאוכלוסיות קצה במשרד הרווחה ולייעוץ בתחומי תוכן של ילדים ונוער בסיכון ברמה הארצית, השרות לילד ולנוער משרד הרווחה והביטחון החברתי",
      },
      {
        year: "1994-2010",
        label: "מנהלת רשת פנימיות לילדים",
        details:
          "ולנוער בסיכון, חברת ד.י.ש פנימיות ובתי ספר לילדים ונוער בסיכון, בתחומים של הדרכה ופיתוח צוותים, ייזום תכניות חדשניות לאוכלוסיות קצה, יצירת שותפויות והדרכה בתוכניות ברמה מקומית וארצית",
      },
    ],
  },
];

export default function Home() {
  // 00
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [image, setImage] = useState("/home/hero2_bg.png");
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    const title: any = document.querySelector(".hero_title");
    const image: any = document.querySelector(".hero_image");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          title.classList.add("animate");
          image.classList.add("animate");
        }
      },
      {
        threshold: 0.3,
      }
    );

    observer.observe(title);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(
      ".section_text, .section_img, .section_btn"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
          }
        });
      },
      { threshold: 0.3 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  useEffect(() => {
    const updateImage = () => {
      const width = window.innerWidth;

      setImage(
        width <= 576
          ? "/home/hero_m.png"
          : width <= 1150
          ? "/home/hero_tab.png"
          : "/home/hero2_bg.png"
      );
    };

    updateImage();
    window.addEventListener("resize", updateImage);
    return () => window.removeEventListener("resize", updateImage);
  }, []);

  useEffect(() => {
    fetch('/data/books.json')
      .then(res => res.json())
      .then(data => {
        setBooks(data.map((book: any) => ({
          ...book,
          image: { url: book.image }
        })));
      })
      .catch(error => {
        console.error('Error loading books:', error);
        // Fallback data
        setBooks([
          {
            id: 1,
            title: "רק לי זה קורה?",
            year: "הוצאה עצמית, 2019.",
            description: "",
            image: { url: "/home/card_img_1.png" },
          },
          {
            id: 2,
            title: "שלוש הנסיכות והאיש הנדיר",
            year: "אמציה הוצאת ספרים, 2017.",
            description: "",
            image: { url: "/home/card_img_2.png" },
          },
          {
            id: 3,
            title: "ניהול שירותי רווחה בישראל",
            year: "הוצאת כרמל, ידיעות ספרים, 2023.",
            description: "",
            image: { url: "/home/card_img_3.png" },
          },
        ]);
      });
  }, []);

  return (
    <>
      <div className="w-full min-h-screen font-sans text-[#333] overflow-x-hidden home_page_wapper">
        {/* NAVBAR */}

        <div className="relative w-full overflow-hidden hero-bg h-[60vh] md:h-[85vh]">
          {/* HERO IMAGE */}
          <img
            src={image}
            alt="hero"
            className="absolute inset-0 w-full h-full object-cover md:object-cover object-bottom"
          />

          {/* NAVBAR */}
          <nav
            style={{ background: `${window.innerWidth <= 776 ? "fff" : ""}` }}
            className="fixed top-0 left-0 w-full z-[100]  backdrop-blur-md"
          >
            <div className="w-full backdrop-blur-md shadow-[0px_4px_50px_0px_#0000000D]">
              {/* Desktop Navigation */}
              <div className="hidden md:flex gap-6 px-10 py-3 justify-start relative z-50">
                <button
                  className="nav_black_btn relative z-50"
                  onClick={() => setIsOpenModal(true)}
                >
                  צרו קשר
                </button>

                <Link to="/about">
                  <button className="nav_black_btn">עשייה</button>
                </Link>
              </div>

              {/* Mobile Navigation */}
              <div className="md:hidden flex items-center justify-end px-6 py-3">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="p-2 rounded-md text-[#F23E2E]"
                >
                  {isOpen ? (
                    <HiX className="h-6 w-6" />
                  ) : (
                    <HiMenu className="h-[30px] w-10" />
                  )}
                </button>
              </div>

              {/* Mobile Dropdown */}
              <div className="relative md:hidden">
                {isOpen && (
                  <div
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                    }}
                    className="absolute top-full left-0 w-full backdrop-blur-md rounded-3xl shadow-lg overflow-hidden z-50"
                  >
                    <div
                      style={{ background: "#fff" }}
                      className="flex flex-col gap-3 px-6 py-4"
                    >
                      <button
                        className="px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors w-full text-center"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsOpenModal(true);
                          setIsOpen(false);
                        }}
                      >
                        צרו קשר
                      </button>

                      <Link to="/about">
                        <button
                          className="px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors w-full text-center"
                          onClick={() => setIsOpen(false)}
                        >
                          עשייה
                        </button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </nav>

          {/* HERO CONTENT */}
          <div className="flex items-center justify-center h-full -mt-10 relative z-10">
            <div className="inline-block text-right">
              <div className="name_mask">
                <div className="logo_text_wrapper">
                  <div className="logo_text logo_top">ד”ר אורלי</div>
                  <div className="logo_text logo_bottom">דביר</div>
                </div>
              </div>

              <p className="logo_p text-black/70 text-base md:text-lg mt-2">
                עובדת סוציאלית ופסיכותרפיסטית
              </p>
            </div>
          </div>
        </div>

        {/* Heading text  */}

        {/* CONTENT BLOCKS */}

        <div className="relative w-full overflow-hidden ">
          <img
            // className="absolute top-0 left-0 w-full h-full object-cover z-0"
            style={{ position: "absolute", left: 0, right: 0, zIndex: 0 }}
            src="/home/home_line_n.png"
            alt="bg"
          />

          <div className="relative z-10">
            <section className="max-w-6xl mx-auto px-6 ">
              {/* down arrow  */}
              <div className="hidden md:flex justify-center">
                <img
                  src="/home/arrow_down.png"
                  className="arrow_bounce"
                  alt="bg"
                  height={120}
                  width={120}
                />
              </div>

              <div className="flex flex-col md:flex-row items-center gap-6 w-full">
                {/* IMAGE */}
                <div className="psycothearapy_image_div hero_image order-1 md:order-2">
                  <img src="/home/Psycothearapy.jpg" alt="bg" />
                </div>

                {/* down arrow  */}
                <div className="md:hidden flex justify-center ">
                  <img
                    src="/home/arrow_down.png"
                    className="arrow_bounce"
                    alt="bg"
                    height={80}
                    width={80}
                  />
                </div>

                {/* TEXT */}
                <h1
                  style={{ color: "#8BBF7B" }}
                  className="hero_title order-2 md:order-1 text-[26px] sm:text-[30px] md:text-[40px] lg:text-[48px] 
    font-bold text-center md:text-right noto-sans"
                >
                  שמחה לשתף אתכם בתחומי העניין והמומחיות שלי, ולהזמין אתכם לחלוק
                  איתי חוויות אישיות מעולמכם.
                </h1>
              </div>

              <div
                style={{ marginTop: 100 }}
                className="grid grid-cols-1 md:grid-cols-[80%_20%] gap-10 md:gap-0 items-center mb-[100px]"
              >
                {/* TEXT SECTION */}
                <div className="order-2 md:order-1">
                  <p
                    style={{
                      fontWeight: "400",
                      fontSize: 16,
                      color: "#191927",
                      direction: "rtl",
                    }}
                    className="leading-relaxed noto-sans section_text"
                  >
                    עולמם של ילדים יכול להיות פשוט ומורכב בו זמנית, לפעמים להיות
                    ילד זו משימה מאתגרת, כמו איך למצוא חברים, להתמודד עם קנאת
                    אחים, להרגיש חרדות ופחדים מדברים קטנים שנראים לפעמים כל כך
                    גדולים, להתגעגע להורה שנמצא רוב השבוע בעבודה, להתאפק ולנסות
                    לשלוט בהתפרצויות ולאבד את הסבלנות – להיות על הקצה. במפגשים
                    טיפוליים אני מציעה להיות עד והד לקולות הנשמעים ולאלה שפחות.
                    להזמין את ההורים לשיח, על מנת לשפר את איכות החיים שלהם וגם
                    של הילדים. לתרום לשמחת חיים, ולתחושת מסוגלות, לפתח יצירתיות,
                    ויכולת ליצור חלופות מיטיבות ומהנות.
                  </p>
                </div>

                {/* IMAGE + BUTTON SECTION */}
                <div className="order-1 md:order-2 flex flex-col items-center gap-4">
                  <button className="ouilate_green_btn section_btn">
                    פסיכותרפיה
                  </button>
                  <div className="flex justify-center">
                    <img
                      src="/home/round_img.png"
                      alt="bg"
                      className="section_img"
                      height={120}
                      width={120}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[80%_20%] gap-10 md:gap-0 items-center mb-[100px]">
                <div className="order-2 md:order-1">
                  <p
                    style={{
                      fontWeight: "400",
                      fontSize: 16,
                      color: "#191927",
                      direction: "rtl",
                    }}
                    className="leading-relaxed  noto-sans section_text "
                  >
                    עולמם של ילדים יכול להיות פשוט ומורכב בו זמנית, לפעמים להיות
                    ילד זו משימה מאתגרת, כמו איך למצוא חברים, להתמודד עם קנאת
                    אחים, להרגיש חרדות ופחדים מדברים קטנים שנראים לפעמים כל כך
                    גדולים, להתגעגע להורה שנמצא רוב השבוע בעבודה, להתאפק ולנסות
                    לשלוט בהתפרצויות ולאבד את הסבלנות – להיות על הקצה. במפגשים
                    טיפוליים אני מציעה להיות עד והד לקולות הנשמעים ולאלה שפחות.
                    להזמין את ההורים לשיח, על מנת לשפר את איכות החיים שלהם וגם
                    של הילדים. לתרום לשמחת חיים, ולתחושת מסוגלות, לפתח יצירתיות,
                    ויכולת ליצור חלופות מיטיבות ומהנות.
                  </p>
                </div>

                <div className="order-1 md:order-2 flex flex-col items-center gap-4">
                  <button className=" ouilate_green_btn section_btn">
                    הדרכה
                  </button>
                  <div className="flex justify-center">
                    <img
                      src="/home/round_2_img.png"
                      alt="bg"
                      className="section_img"
                      height={120}
                      width={120}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[80%_20%] gap-10 md:gap-0 items-center mb-[100px]">
                <div className="order-2 md:order-1">
                  <p
                    style={{
                      fontWeight: "400",
                      fontSize: 16,
                      color: "#191927",
                      direction: "rtl",
                    }}
                    className="leading-relaxed  noto-sans section_text"
                  >
                    עולמם של ילדים יכול להיות פשוט ומורכב בו זמנית, לפעמים להיות
                    ילד זו משימה מאתגרת, כמו איך למצוא חברים, להתמודד עם קנאת
                    אחים, להרגיש חרדות ופחדים מדברים קטנים שנראים לפעמים כל כך
                    גדולים, להתגעגע להורה שנמצא רוב השבוע בעבודה, להתאפק ולנסות
                    לשלוט בהתפרצויות ולאבד את הסבלנות – להיות על הקצה. במפגשים
                    טיפוליים אני מציעה להיות עד והד לקולות הנשמעים ולאלה שפחות.
                    להזמין את ההורים לשיח, על מנת לשפר את איכות החיים שלהם וגם
                    של הילדים. לתרום לשמחת חיים, ולתחושת מסוגלות, לפתח יצירתיות,
                    ויכולת ליצור חלופות מיטיבות ומהנות.
                  </p>
                </div>

                <div className="order-1 md:order-2 flex flex-col items-center gap-4">
                  <button className=" ouilate_green_btn section_btn">
                    הדרכה
                  </button>
                  <div className="flex justify-center">
                    <img
                      src="/home/round_3_img.png"
                      alt="bg"
                      className="section_img"
                      height={120}
                      width={120}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* BOOKS SECTION */}

            <section
              style={{ direction: "rtl" }}
              className="max-w-6xl mx-auto px-6 py-5 md:py-5"
            >
              <button className="ouilate_green_btn mb-5">ספרים</button>
              <div className="grid md:grid-cols-3 gap-10">
                {books.map((b) => (
                  <div key={b.id}>
                    {/* Card Image */}
                    <div className="relative group overflow-hidden rounded-lg shadow h-64 cursor-pointer">
                      {/* Default Image */}
                      <img
                        src={b.image?.url || "/home/card_img_1.png"}
                        alt={b.title}
                        className="w-full h-full  rounded-lg transition-opacity duration-500 group-hover:opacity-0"
                      />
                      {/* Hover Image */}
                      <img
                        src={b.image?.url || "/home/card_img_1.png"}
                        alt={b.title}
                        className="absolute top-0 left-0 w-full h-full object-cover rounded-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />

                      {/* Overlay + Slide-up Hover Text */}
                      <div
                        className="
    absolute inset-0
    opacity-0 
    group-hover:opacity-100 
    transition-opacity 
    duration-500 
    flex items-end justify-center p-4
    bg-gradient-to-t
    from-black/80
    via-black/40
    to-white/0
  "
                      >
                        <p className="text-white text-sm text-center transform translate-y-12 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                          {b.description || ""}
                        </p>
                      </div>
                    </div>

                    {/* Normal text below card */}
                    <div className="mt-2 text-center md:text-right">
                      <p className="font-semibold noto-sans">{b.title}</p>
                      <p className="text-sm noto-sans text-[#191927]">
                        הוצאה: {b.year}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* swiper */}
            <div
              className="w-full mt-10 npm md:mt-[40px] mb-10 md:mb-[70px]" //mt-[40px] ne ane mb-[40px] ne mt-mb-10 karya
              dir="rtl"
            >
              {/* Swiper Container */}
              <div className="md:pr-8 lg:pr-16">
                <Swiper
                  dir="rtl"
                  slidesPerView={1}
                  spaceBetween={20}
                  centeredSlides={true}
                  pagination={{ clickable: true }}
                  // modules={[Pagination]}
                  breakpoints={{
                    0: { slidesPerView: 1 },
                    640: {
                      slidesPerView: 1,
                      spaceBetween: 30,
                      centeredSlides: false,
                    },
                    768: {
                      slidesPerView: 1,
                      spaceBetween: 30,
                      centeredSlides: false,
                    },
                    1024: {
                      slidesPerView: 1.5,
                      spaceBetween: 60,
                      centeredSlides: false,
                    },
                    1900: {
                      slidesPerView: 1.5,
                      spaceBetween: 60,
                      centeredSlides: false,
                    },
                  }}
                  className="w-full max-w-[1900px]  px-4!"
                >
                  {slides.map((item) => (
                    <SwiperSlide key={item.id}>
                      <div className="flex flex-col lg:p-6 md:p-4 p-0 min-h-[420px]">
                        {/* Row for text and button */}
                        <div className="flex flex-col-reverse md:flex-row  justify-between items-start gap-4 w-full">
                          <div className="shrink-0 order-2 md:order-1">
                            <button className="bg-[#FFFFFF1A] noto-sans font-medium border-2 border-[#8BBF7B] px-6 py-1 rounded-full text-[29px] text-[#191927] whitespace-nowrap">
                              {item.buttonText}
                            </button>
                          </div>
                          {/* Text section */}
                          <div className="flex-1 space-y-3 order-1 md:order-2">
                            {item.sections.map((section, idx) => (
                              <div
                                key={idx}
                                className="overflow-hidden"
                                style={{ display: "flow-root" }}
                              >
                                <span
                                  className="font-bold text-[#191927] underline decoration-1 noto-sans text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] underline-offset-2"
                                  style={{
                                    float: "inline-start",
                                    marginInlineEnd: "4px",
                                  }}
                                >
                                  {section.year}
                                </span>
                                <span className="font-regular text-[#191927] text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] noto-sans">
                                  {section.details}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>

        {/* footer section */}
        <div className="relative z-10">
          <section
            className="w-full pt-20 px-4 md:px-10 flex flex-col items-center text-center bg-cover bg-no-repeat relative pb-32"
            style={{
              backgroundImage: "url('home/footer_img.png')",
              backgroundPosition: "center top",
            }}
            dir="rtl"
          >
            <div className="max-w-md w-full text-center">
              <h2 className="noto-sans font-semibold text-[#191927] text-[38px] mb-8">
                צור קשר
              </h2>

              <form className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="שם פרטי ושם משפחה"
                  className="w-full h-[54px] noto-sans bg-white font-extralight text-[#9B9BAE] p-3 rounded-[5px] border-[1.6px] border-[#4D4D651A] shadow-[0px_0px_12px_1.6px_#00000008] focus:outline-none"
                />

                <input
                  type="text"
                  placeholder="טלפון"
                  className="w-full h-[54px] noto-sans bg-white font-extralight text-[#9B9BAE] p-3 rounded-[5px] border-[1.6px] border-[#4D4D651A] shadow-[0px_0px_12px_1.6px_#00000008] focus:outline-none"
                />

                <input
                  type="email"
                  placeholder="כתובת מייל"
                  className="w-full h-[54px] noto-sans bg-white font-extralight text-[#9B9BAE] p-3 rounded-[5px] border-[1.6px] border-[#4D4D651A] shadow-[0px_0px_12px_1.6px_#00000008] focus:outline-none"
                />

                <textarea
                  rows={6}
                  placeholder="איך אוכל לעזור לך?"
                  className="w-full noto-sans bg-white font-extralight text-[#9B9BAE] p-3 rounded-[5px] border-[1.6px] border-[#4D4D651A] shadow-[0px_0px_12px_1.6px_#00000008] focus:outline-none"
                ></textarea>

                <div
                  className="w-full text-center md:text-left md:rtl:text-left!"
                  dir="ltr"
                >
                  <button className="mx- mb-[100px] md:mx-0 px-10 py-[9px] text-[23px] noto-sans font-regular border border-[#191927] text-[#191927] rounded-full">
                    שלח
                  </button>
                </div>
              </form>
            </div>
          </section>
          <footer
            className="absolute w-full bottom-0 py-5 text-center  shadow-[0px_0px_30px_5px_#0000001A] backdrop-blur-[50px]
         bg-[#F9EAEA33]"
          >
            <div className="flex flex-col items-center gap-4 text-gray-700">
              {/* Navigation Links */}
              <div className="flex flex-col md:flex-row gap-3 md:gap-6 text-sm md:text-base">
                {/* 3 Links — ALWAYS Visible */}
                <a href="#" className="hover:underline">
                  בית
                </a>
                <a href="#" className="hover:underline">
                  עשייה
                </a>
                <a href="#" className="hover:underline">
                  צור קשר
                </a>

                {/* Extra Links — DESKTOP ONLY */}
                <a href="#" className="hover:underline hidden md:block">
                  הרצאות וסדנאות
                </a>
                <a href="#" className="hover:underline hidden md:block">
                  עדויות
                </a>
              </div>

              {/* Contact Information */}
              <div className="flex-col md:flex-row items-center gap-1 md:gap-4 text-sm hidden md:block">
                <div>נייד: 0508528986</div>
                <a
                  href="mailto:ory@hevruta.org.il"
                  className="text-blue-600 underline"
                >
                  מייל: ory@hevruta.org.il
                </a>
              </div>

              {/* Website + Copyright */}
              <div className="flex-col md:flex-row items-center gap-1 md:gap-8 text-sm mt-2 hidden md:block">
                <span>עיצוב ע״י יותם שניידרמן (2025)</span>
                <a href="#" className="hover:underline">
                  www.gstars.com
                </a>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {isOpenModal && <ContactPopup setOpen={setIsOpenModal} />}
    </>
  );
}
