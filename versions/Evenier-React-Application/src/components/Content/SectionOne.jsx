import React from "react";

const SectionOne = () => {
  return (
    <section className="section-padding bg-theme min-vh-lg-100 min-vh-sm-auto align-items-center justify-content-center">
      <div className="container">
        <div className="wpo-section-title no-margin-bottom no-lines responsive-section">
          <h4>Heading</h4>
          <h2 className="wow zoomIn" data-wow-duration="1s">
            Well-planned events,
            <br />
            trusted by many
          </h2>
          <span className="curtain-reveal"></span>
          <p>
            Convallis gravida odio viverra nisi, aliquam sem netus. Sed at
            semper at lacus. Nam integer nunc pellentesque nunc pulvinar donec
            scelerisque. Malesuada massa facilisis aliquam nunc ut nisl
            tincidunt nibh. Massa feugiat vitae habitant metus viverra. Praesent
            massa habitant sapien odio ac scelerisque praesent id.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SectionOne;
