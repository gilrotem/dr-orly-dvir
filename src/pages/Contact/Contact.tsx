import { IoMdClose } from "react-icons/io";
export default function ContactPopup({
  setOpen,
}: {
  setOpen: (v: boolean) => void;
}) {
  return (
    <div
      className="
        flex items-center justify-center
      "
      style={{
        position: "fixed",
        right: 0,
        bottom: 0,
        left: 0,
        top: 0,
        zIndex: 999, // YOUR EXACT VALUE
        background: "rgba(0,0,0,0.17)", // YOUR EXACT VALUE
        backdropFilter: "blur(10px)", // (optional) remove if you don't want blur
      }}
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-[400px] rounded-2xl p-1"
        style={{ zIndex: 1000 }} // form upar rakha hai
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Inner */}
        <div className="bg-white rounded-xl relative overflow-hidden pb-8 pt-0 min-h-[420px]">
          {/* Close Button */}
          <button
            className="absolute top-3 right-3"
            style={{ zIndex: 1100 }}
            onClick={() => setOpen(false)}
            aria-label="Close"
            type="button"
          >
            <IoMdClose size={30} className="text-red-400 hover:text-red-600 cursor-pointer" />
          </button>
          {/* Title */}
          <h2
            className="text-center text-[2rem] font-bold text-black mb-2 select-none pb-6 pt-8 relative"
            style={{ fontFamily: "inherit", zIndex: 20 }}
          >
            צרו קשר
          </h2>
          {/* Gradient BG */}
          <div
            className="absolute left-0 right-0 mx-auto w-full h-[520px] top-[110px]"
            style={{
              borderTopLeftRadius: "120% 12%",
              borderTopRightRadius: "120% 12%",
              background:
                "radial-gradient(ellipse 95% 85% at 50% 90%, rgba(239, 211, 196, 0.75) 20%, rgba(191, 199, 238, 0.75) 100%)",
            }}
            aria-hidden
          />
          {/* FORM */}
          <form
            className="relative flex flex-col gap-4 items-stretch px-6 mt-[60px]"
            dir="rtl"
            style={{ zIndex: 20 }}
          >
            <input
              type="text"
              placeholder="שם פרטי ושם משפחה"
              className="p-2.5 rounded-md border border-gray-200 bg-white shadow-sm"
            />
            <input
              type="text"
              placeholder="טלפון"
              className="p-2.5 rounded-md border border-gray-200 bg-white shadow-sm"
            />
            <input
              type="email"
              placeholder="כתובת מייל"
              className="p-2.5 rounded-md border border-gray-200 bg-white shadow-sm"
            />
            <textarea
              placeholder="איך אוכל לעזור לכם?"
              className="p-2.5 rounded-md border border-gray-200 bg-white shadow-sm h-[70px] resize-none"
            />
            <button
              type="submit"
              className="cursor-pointer self-end ml-8 px-7 py-1.5 mt-1 rounded-full border border-black text-black hover:bg-black hover:text-white transition"
            >
              שלח
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
