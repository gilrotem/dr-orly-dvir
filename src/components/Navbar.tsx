import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";

const Navbar = ({ setIsOpenModal }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="w-full   bg-white/50 backdrop-blur-[30px]
     shadow-[0px_4px_50px_0px_#0000000D]
     fixed top-0 left-0 z-50"
    >
      {/* Left Buttons */}
      <div className=" mx-auto px-4 py-4 flex items-center justify-between">
        <div className="hidden md:flex items-center gap-3">
          <button style={{cursor: "pointer"}}  onClick={() => setIsOpenModal(true)} className="border-[1.31px] border-[#191927] noto-sans text-[#191927] font-regular px-3 md:px-4 py-1 rounded-full text-[16px] lg:text-[30px] md:text-[22px]  whitespace-nowrap">
            צור קשר
          </button>
          <Link to="/">
            <button className=" cursor-pointer noto-sans bg-[#F23E2E] border-[1.31px] border-[#F9EAEA] font-semibold text-[#F9EAEA] px-3 md:px-4 py-1 rounded-full shadow-[0px_0px_4px_0px_#00000026] text-[16px] lg:text-[30px] md:text-[22px] whitespace-nowrap">
              עשייה
            </button>
          </Link>
        </div>

        {/* Center/Left - Mobile brand (Hebrew text) */}
        <div className="md:hidden noto-sans text-[#191927] font-regular text-[30px]">
          עשייה
        </div>
        {/* Right Arrow Button */}
        <div className="hidden md:flex">
          <button className="border-[1.31px] border-[#191927] rounded-[130px] lg:px-[33px] lg:py-[20px] px-[20px] py-[10px]  flex items-center justify-center hover:bg-gray-100 transition">
            <img
              src="/images/nav-right-arrow.png"
              alt=""
              className="lg:w-[27px] w-[16px]"
            />
          </button>
        </div>
        {/* Mobile hamburger menu */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md text-[#F23E2E] "
          >
            {isOpen ? (
              <HiX className="h-6 w-6" />
            ) : (
              <HiMenu className="h-[30px] w-[40px]" />
            )}
          </button>
        </div>
      </div>
      {/* Mobile menu dropdown */}
      {isOpen && (
        <div className="md:hidden backdrop-blur-md rounded-3xl mt-2 shadow-lg overflow-hidden">
          <div className="flex flex-col gap-3 px-6 py-4">
            <button
              onClick={() => setIsOpenModal(true)}
              className="px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors w-full text-center"
            >
              צרו קשר
            </button>
            <Link to="/">
              <button
                className="px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors w-full text-center"
                // onClick={() => setIsOpen(false)}
              >
                עשייה
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
