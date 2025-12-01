


const Breadcrumb = () => {
  return (
    <div className="hidden sm:flex justify-center px-4 py-4">
      <nav className=" items-center justify-center gap-2 text-[14px] sm:text-[18px] md:text-[22px] lg:text-[22px] font-regular ">
        <a href="/" className="font-regular text-[22px] noto-sans text-[#F23E2E]">
         עשייה
        </a>
        <span className="text-[#000000] noto-sans ">{"<"}</span> 
        <span className="text-[#000000] font-regular noto-sans text-[22px]">בית</span>
      </nav>
    </div>
  );
};

export default Breadcrumb;
