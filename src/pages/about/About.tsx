import { useState } from "react";
import Breadcrumb from "../../components/Breadcrumb";
import Navbar from "../../components/Navbar";
import ArticlesSlider from "./commoncomponent/ArticlesSlider";
import BooksSection from "./commoncomponent/BooksSection";
import ContactSection from "./commoncomponent/ContactSection";
import PublicationsTimeline from "./commoncomponent/PublicationsTimeline";
import ContactPopup from "../Contact/Contact";

const About = () => {
  const [isOpenModal, setIsOpenModal] = useState(false);
  return (
    <div>
      <div className="relative">
        {/* Line image behind only BooksSection to ContactSection */}
        <div className="absolute top-[450px] bottom-[0]  w-full -z-10 hidden md:block">
          <img
            src="/images/about-bg-lineimg.png"
            alt="decorative line bg"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Sections that should have the line behind */}
        <div className="relative z-10">
          <section className="relative min-h-screen pt-20">
            {/* Background green */}
            <div className="absolute inset-0 -z-20">
              <img
                src="/images/bg-green.png"
                alt="green background"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Fixed Navbar */}
            <div className="fixed top-0 left-0 right-0 z-50">
              <Navbar  setIsOpenModal={setIsOpenModal}/>
            </div>

            {/* Breadcrumb */}
            <div className="relative z-10 container mx-auto px-4 py-4">
              <Breadcrumb />
            </div>

            {/* Content */}
            <BooksSection />
          </section>

          <ArticlesSlider />
          <PublicationsTimeline />
          <ContactSection />
        </div>
      </div>

      {isOpenModal && <ContactPopup setOpen={setIsOpenModal} />}
    </div>
  );
};

export default About;
