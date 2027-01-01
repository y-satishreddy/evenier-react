import Banner from "../../components/Banner/Banner";
import Collaborators from "../../components/Collaborators/Collaborators";
import SectionOne from "../../components/Content/SectionOne";
import Counter from "../../components/Counter/COunter";
import Footer from "../../components/Footer/Footer";
import Form from "../../components/Form/Form";
import Imports from "../../components/Imports/Imports";
import Navbar from "../../components/Navbar/Navbar";
import WhyEvenire from "../../components/WhyEvenier/WhyEvenier";
import ServiceSection from "../../components/Services-Home/ServicesHome";
import TestimonialSection from "../../components/Testimonials/Testimonials";
const Home = () => {
  return (
    <>
      <Imports />
      <Navbar />
      <Banner />
      <SectionOne />
      {/* <WhyEvenire /> */}
      <ServiceSection />
      <Counter />
      <Form />
      <Collaborators />
      <TestimonialSection />
      <Footer />
    </>
  );
};

export default Home;
