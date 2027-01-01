import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import AboutUsBanner from "../../components/About-Us/Banner-About-Us/AboutUsBanner";
import AboutSection from "../../components/About-Us/About-Us-Vision/AboutUsVision";
import WhyEvenire from "../../components/About-Us/Why/WhyEvenier";
import Footer from "../../components/Footer/Footer";
const AboutUs = () => {
  return (
    <>
      <Navbar />
      <AboutUsBanner />
      <AboutSection />
      <br />
      <WhyEvenire />
      <Footer />
    </>
  );
};

export default AboutUs;
