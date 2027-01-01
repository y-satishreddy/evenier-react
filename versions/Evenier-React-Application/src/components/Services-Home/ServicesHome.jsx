import React from "react";
import img1 from "../../assets/images/service/img-1.jpg";
import img2 from "../../assets/images/service/img-2.jpg";
import img3 from "../../assets/images/service/img-3.jpg";

const ServiceSection = () => {
  return (
    <section className="wpo-Service-section section-padding-60" id="Service">
      <div className="container">
        <div className="wpo-section-title">
          <h4>Our Services</h4>
          <h2>WHAT WE OFFER FOR YOU</h2>
        </div>
        <div className="wpo-Service-wrap">
          <div className="row">
            {/* Service Item 1 */}
            <div className="col-lg-4 col-md-4 col-sm-12 col-12">
              <div className="wpo-Service-item">
                <div className="wpo-Service-img">
                  <img src={img1} alt="Wedding Event" />
                </div>
                <div className="wpo-Service-text">
                  <a href="weddingEvents.php">Wedding Events</a>
                </div>
              </div>
            </div>

            {/* Service Item 2 */}
            <div className="col-lg-4 col-md-4 col-sm-12 col-12">
              <div className="wpo-Service-item">
                <div className="wpo-Service-img">
                  <img src={img2} alt="Corporate Event" />
                </div>
                <div className="wpo-Service-text">
                  <a href="corporateEvents.php">Corporate Events</a>
                </div>
              </div>
            </div>

            {/* Service Item 3 */}
            <div className="col-lg-4 col-md-4 col-sm-12 col-12">
              <div className="wpo-Service-item">
                <div className="wpo-Service-img">
                  <img src={img3} alt="School Event" />
                </div>
                <div className="wpo-Service-text">
                  <a href="schoolEvents.php">School Events</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
