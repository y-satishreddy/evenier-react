import React from "react";
import aboutImage from "../../assets/images/about/1.png"; // Adjust path if needed

const WhyEvenire = () => {
  return (
    <section className="wpo-about-section section-padding-60">
      <div className="container">
        <div className="wpo-about-wrap">
          <div className="row">
            <div className="col-lg-6 col-md-12 col-12">
              <div
                className="wpo-about-item wow fadeInLeftSlow"
                data-wow-duration="1500ms"
              >
                <div className="wpo-about-img">
                  <img src={aboutImage} alt="Loading" className="rounded-3" />
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-12">
              <div
                className="wpo-about-text wow fadeInRightSlow"
                data-wow-duration="1600ms"
              >
                <div className="education-area ex-wiget">
                  <h2>Why Choose Evenire?</h2>
                  <ul>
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
      </div>
    </section>
  );
};

export default WhyEvenire;
