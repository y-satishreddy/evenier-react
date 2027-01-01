import React, { useEffect } from "react";
import WOW from "wowjs";

const ServiceDetails = () => {
  useEffect(() => {
    new WOW.WOW().init();
  }, []);

  return (
    <section className="wpo-service-details-area section-padding-60 pt-0 pb-0">
      <div className="container">
        <div className="wpo-p-details-section">
          <div className="process-wrap">
            <div className="row">
              {[
                { icon: "flaticon-dove", title: "Theme & Design" },
                { icon: "flaticon-edit", title: "Venue Planning" },
                { icon: "flaticon-wedding", title: "Budget Structuring" },
                { icon: "flaticon-dove", title: "Dreamy Decor" },
                { icon: "flaticon-dove", title: "Gourmet Catering" },
                { icon: "flaticon-dove", title: "Guest Management" },
                {
                  icon: "flaticon-dove",
                  title: "Travel & Transport Arrangements",
                },
                {
                  icon: "flaticon-dove",
                  title: "Photography & Cinematography",
                },
                { icon: "flaticon-dove", title: "Makeup, Mehendi & Live Acts" },
                {
                  icon: "flaticon-dove",
                  title: "Venue Tie-ups: Halls, Resorts & Hotels",
                },
                {
                  icon: "flaticon-dove",
                  title: "Custom E-invites & Print Invites",
                },
                {
                  icon: "flaticon-dove",
                  title: "Personalised Wedding Websites",
                },
              ].map((item, index) => (
                <div key={index} className="col-lg-4 col-md-6 col-12">
                  <div
                    className="process-item wow fadeInUp"
                    data-wow-duration={`${1000 + index * 200}ms`}
                  >
                    <div className="process-icon">
                      <i className={`fi ${item.icon}`}></i>
                    </div>
                    <div className="process-text">
                      <h3>{item.title}</h3>
                      <p>
                        If you are going to use a passage of Lorem Ipsum, you
                        need to be sure there isn't.
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetails;
