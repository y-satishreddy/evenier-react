import React, { useEffect } from "react";
import aboutImg from "../../../assets/images/about/3.jpg"; // ✅ Adjust path if needed
import WOW from "wowjs";

const WhyChooseSection = () => {
  useEffect(() => {
    new WOW.WOW({
      live: false,
    }).init();
  }, []);

  return (
    <section className="wpo-about-section section-padding-60 pt-0 pb-0">
      <div className="container">
        <div className="wpo-about-wrap">
          <div className="row align-items-center justify-content-center">
            {/* Image */}
            <div className="col-lg-6 col-md-12 col-12">
              <div
                className="wpo-about-item wow fadeInRightSlow"
                data-wow-duration="1800ms"
              >
                <div className="wpo-about-img">
                  <img src={aboutImg} alt="About" />
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="col-lg-6 col-md-12 col-12">
              <div
                className="wpo-about-text wow fadeInLeftSlow"
                data-wow-duration="1700ms"
              >
                <h4>Why Choose Evenire?</h4>
                <ul className="ml-25">
                  <li>15+ Years of Experience</li>
                  <li>10,000+ Decor Projects Completed</li>
                  <li>30+ Full-time Professionals</li>
                  <li>Full-scale End-to-End Execution</li>
                  <li>Detailed and Driven by Passion</li>
                  <li>Strategic Partnerships with Venues</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
