import "./popUpForm.css";
import TopImage from "../../assets/images/contact/1.png";
import BottomImage from "../../assets/images/contact/2.png";
const PopUpForm = () => {
  return (
    <section className="form-overlay">
      <div className="form-section">
        <div>
          <img src={TopImage} alt="" className="top-image" />
        </div>
        <div className="wpo-section-title">
          <h2 className="title-form">Enquire Now</h2>
        </div>
        <form method="post" id="contact-form-main" className="main-form">
          <div className="form-div">
            <input
              type="text"
              className="form-field"
              name="name"
              id="name"
              placeholder="Name"
            />
          </div>
          <div className="form-div">
            <input
              type="email"
              className="form-field"
              name="email"
              id="email"
              placeholder="Email"
            />
          </div>

          <div className="form-div">
            <select name="guest" className="form-field" defaultValue="">
              <option value="" disabled hidden>
                Event Type
              </option>
              <option value="wedding">Weddings Events</option>
              <option value="corporate">Corporate Events</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-div">
            <input
              className="form-field"
              name="date"
              autocomplete="off"
              type="text"
              id="datepicker"
              placeholder="Event Date"
            />
          </div>

          <div className="form-div">
            <button type="submit" className="theme-btn-s3">
              Submit Now
            </button>
          </div>
        </form>
        <div>
          <img src={BottomImage} alt="" className="bottom-image" />
        </div>
      </div>
    </section>
  );
};

export default PopUpForm;
