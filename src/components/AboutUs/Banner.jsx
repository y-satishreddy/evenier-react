import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const WelcomeSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 }); // initialize with 1s duration globally
  }, []);

  return (
    <section className="section-padding-60 bg-theme">
      <div className="container">
        <div className="wpo-section-title no-margin-bottom no-lines text-start p-3">
          <h2 className="text-capitalize" data-aos="zoom-in">
            Preserving the joy, beauty, and meaning of your most special
            occasions
          </h2>
          <p className="gilroy-font">
            We craft experiences that mirror your vision, from intimate weddings
            to corporate celebrations. With a professional dedicated team, we
            pour passion and precision into every detail to make each moment
            unforgettable.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
