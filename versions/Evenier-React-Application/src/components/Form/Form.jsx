import React from "react";
import img1 from "../../assets/images/contact/img-1.jpg";
import img2 from "../../assets/images/contact/img-2.jpg";
import vector1 from "../../assets/images/contact/1.png";
import vector2 from "../../assets/images/contact/2.png";

const Form = () => {
  return (
    <section className="wpo-contact-section section-padding-60">
      <div className="container-fluid">
        <div className="row align-items-center">
          {/* Left Image */}
          <div className="col col-xl-4 col-lg-3 col-md-3 col-12">
            <div className="contact-img">
              <img src={img1} alt="Contact Visual 1" />
            </div>
          </div>

          {/* Form Center Area */}
          <div className="col col-xl-4 col-lg-6 col-md-6 col-12">
            <div className="wpo-contact-section-wrapper">
              <div className="wpo-contact-form-area">
                <div className="wpo-section-title">
                  <h4>Lets Meet</h4>
                  <h2>Make An Inquiry</h2>
                </div>
                <form
                  method="post"
                  className="contact-validation-active"
                  id="contact-form-main"
                >
                  <div>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      id="name"
                      placeholder="Name"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      id="email"
                      placeholder="Email"
                    />
                  </div>

                  <div>
                    <select name="guest" className="form-control">
                      <option disabled selected>
                        Event Type
                      </option>
                      <option>Weddings Events</option>
                      <option>Schools Events</option>
                      <option>Corporate Events</option>
                    </select>
                  </div>

                  <div className="date">
                    <input
                      className="form-control"
                      name="date"
                      autoComplete="off"
                      type="text"
                      id="datepicker"
                      placeholder="Event Date"
                    />
                  </div>

                  <div className="submit-area">
                    <button type="submit" className="theme-btn-s3">
                      Send An Inquiry
                    </button>
                    <div id="c-loader">
                      <i className="ti-reload"></i>
                    </div>
                  </div>

                  <div className="clearfix error-handling-messages">
                    <div id="success">Thank you</div>
                    <div id="error">
                      Error occurred while sending email. Please try again
                      later.
                    </div>
                  </div>
                </form>
              </div>

              {/* Decorative Vectors */}
              <div className="vector-1">
                <img src={vector1} alt="Vector 1" />
              </div>
              <div className="vector-2">
                <img src={vector2} alt="Vector 2" />
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="col col-xl-4 col-lg-3 col-md-3 col-12">
            <div className="contact-img">
              <img src={img2} alt="Contact Visual 2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Form;
