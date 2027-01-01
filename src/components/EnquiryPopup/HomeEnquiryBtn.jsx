import { useState } from "react";
import vector1 from "../../assets/images/contact/1.png";
import vector2 from "../../assets/images/contact/2.png";
import "./EnquiryBtn.css";
const EnquiryPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  // Open popup
  const handleOpen = () => setIsOpen(true);

  // Close popup
  const handleClose = () => setIsOpen(false);

  // Handle overlay click
  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("popup-overlay")) {
      handleClose();
    }
  };

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    console.log("Form submitted:", formData);
    alert("Form submitted successfully!");
    handleClose();
  };

  return (
    <>
      {/* Sticky Button */}
      <div className="enquiry-btn" onClick={handleOpen}>
        Enquire Now
      </div>

      {/* Popup Overlay */}
      {isOpen && (
        <div className="popup-overlay" onClick={handleOverlayClick}>
          <div className="popup">
            <span className="close-btn" onClick={handleClose}>
              &times;
            </span>
            <section className="wpo-contact-section">
              <div className="container-fluid">
                <div className="row align-items-center">
                  {/* Left Image */}

                  {/* Contact Form */}
                  <div className="col col-xl-12 col-lg-6 col-md-6 col-12">
                    <div className="wpo-contact-section-wrapper">
                      <div className="wpo-contact-form-area" data-aos="zoom-in">
                        <div className="wpo-section-title margin-bottom-0 ">
                          {/* <h4>Let’s bring your next event to life</h4> */}
                          <h2 className="gilroy-font">Enquire Now</h2>
                        </div>
                        <form onSubmit={handleSubmit} id="contact-form-main">
                          <div>
                            <input
                              type="text"
                              className="form-control gilroy-font pt-10"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Name"
                              required
                            />
                          </div>
                          <div>
                            <input
                              type="email"
                              className="form-control gilroy-font"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="Email"
                              required
                            />
                          </div>
                          <div>
                            <select
                              name="eventType"
                              className="form-control gilroy-font"
                              value={formData.eventType}
                              onChange={handleChange}
                              required
                            >
                              <option value="" disabled>
                                Event Type
                              </option>
                              <option>Weddings Events</option>
                              <option>Schools Events</option>
                              <option>Corporate Events</option>
                            </select>
                          </div>
                          <div>
                            <input
                              className="form-control gilroy-font"
                              name="date"
                              type="date"
                              value={formData.date}
                              onChange={handleChange}
                              required
                            />
                          </div>
                          <div className="submit-area">
                            <button
                              type="submit"
                              className="theme-btn-s3 gilroy-font"
                              disabled={status.loading}
                            >
                              {status.loading
                                ? "Sending..."
                                : "Send An Enquiry"}
                            </button>
                          </div>
                          <div className="clearfix error-handling-messages">
                            {status.success && (
                              <div id="success" className="gilroy-font">
                                {status.success}
                              </div>
                            )}
                            {status.error && (
                              <div id="error" className="gilroy-font">
                                {status.error}
                              </div>
                            )}
                          </div>
                        </form>
                      </div>

                      {/* Decorative Vectors */}
                      <div className="vector-1" data-aos="fade-up">
                        <img src={vector1} alt="Vector Decoration 1" />
                      </div>
                      <div className="vector-2" data-aos="fade-down">
                        <img src={vector2} alt="Vector Decoration 2" />
                      </div>
                    </div>
                  </div>

                  {/* Right Image */}
                </div>
              </div>
            </section>
          </div>
        </div>
      )}
    </>
  );
};

export default EnquiryPopup;
