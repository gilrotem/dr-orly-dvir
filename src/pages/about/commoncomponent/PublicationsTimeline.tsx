

const PublicationsTimeline = () => {
  const publications = [
    {
      year: 2020,
      title:
        "תכנית מבוקרת נגדית, חזרה על המסר - תגובת הציבור להודעות אזהרה במשך הגבורה, שפסטפם פרסומים פוליטיים",
      subtitle: "דבר, א. | מהדורת כזגזתק, 2-3 (229-232)",
    },
    {
      year: 2013,
      title: "תכנית מבוקרת נגדית, חזרה למסר - תגובת הציבור להודעות אזהרה במשך",
      subtitle:
        "דבר, א. (ושלום) | האזנות בריכז הפגנסן להכתבה שברכה להודעה משב כזהרה והזפצרות למסר...",
    },
    {
      year: 2012,
      title:
        "מהנגשת שיע, תפוקת שבדדים שקפוזיה בצוד אגודתם במגוונת לגלמים ובחגר בבסיון",
      subtitle: "דבר, א. ודוד, ה. | וסמיס (38) 136, (111-132)",
    },
    {
      year: 2010,
      title:
        "האגודות שב תכונת הדעות ומבקרת הגדים עם בנט שיב לקיה שפספיסטת והממצונים במגוונת",
      subtitle: "דבר, א. ודוד, ה. | הפמסטיפט, ח. | וסמיס (32) 110, (87-110)",
    },
    {
      year: 2010,
      title:
       "משכל נשיס במבספקט ד. ק. ר - שיט מעגלים בקבץ",
      subtitle: "דבר, א. | גובסקון לגמה היו-מוחיוברקלי- (20-21)",
    },
    {
      year: 2007,
      title:
        "תילדות עבבסט והתעתת עובדאות, שקורוא, חוא אספד סגססת נבגזכת סנטת, הדחשת לזהן בבית...",
      subtitle: "דבר, א. | שבולוז חסותור - אוניברסיטת בן-אזיש",
    },
  ];
  return (
    <div
      className="min-h-screen   px-[18px] sm:px-[40px] md:px[60px] lg:px-[150px]"
      dir="rtl"
    >
      <div className=" mx-auto">
        {/* Header */}
        <h1 className=" text-center noto-sans md:text-start leading-[70px]  text-[64px] md:text-[64px] lg:text-[136px] font-bold text-[#BC98FF] mb-[70px] ">
          פרסומים
        </h1>

        {/* Timeline */}
        <div>
          {/* Publications List */}
          <div className="space-y-8">
            {publications.map((pub, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row items-start sm:items-center lg:items-start gap-4 sm:gap-8 "
              >
                {/* Year Badge */}
                <div className="flex-shrink-0 py-[10px] px-[43px] bg-white border-1 border-[#F23E2E] rounded-[179px] flex items-center justify-center text-[#191927]  lg:text-[30px] md:text-[25px] sm:text-[18px] text-[14px] noto-sans font-extralight text-[#191927] z-10">
                  {pub.year}
                </div>

                {/* Content Card */}
                <div
                  className="w-full flex-1 flex flex-col md:flex-row  bg-[#FFFFFF80] rounded-[3px] py-[30px] px-[40px] flex items-end justify-between gap-4 backdrop-blur-[10px]"
                  style={{ boxShadow: "0px 0px 16.89px 2.81px #0000000D" }}
                >
                  <div className="flex-1">
                    <h3 className="noto-sans font-semibold text-[#191927] lg:text-[24px] text-[16px] md:text-[18px] leading-relaxed">
                      {pub.title}
                    </h3>
                    <p className="oto-sans font-semibold text-[#191927] lg:text-[24px] text-[16px] md:text-[18px] leading-relaxed">{pub.subtitle}</p>
                  </div>
                  <button className="flex-shrink-0 flex items-center gap-2 text-purple-400 hover:text-purple-600 transition-colors text-sm font-medium mt-1">
                    <span className=" underline noto-sans font-semibold text-[#191927] lg:text-[26px] text-[16px] md:text-[18px] leading-relaxed">הורדה</span>
                    {/* <FiDownload className="w-4 h-4" /> */}
                    <img src="/images/down-arrow.png" alt="" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicationsTimeline;
