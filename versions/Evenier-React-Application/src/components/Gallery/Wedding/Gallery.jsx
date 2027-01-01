import React from "react";
import { Fancybox as NativeFancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

// Image imports
import img12 from "../../../assets/images/portfolio/12.jpg";
import img13 from "../../../assets/images/portfolio/13.jpg";
import img14 from "../../../assets/images/portfolio/14.jpg";
import img15 from "../../../assets/images/portfolio/15.jpg";
import img16 from "../../../assets/images/portfolio/16.jpg";
import img17 from "../../../assets/images/portfolio/17.jpg";

const PortfolioGallery = () => {
  // Automatically bind Fancybox to DOM
  React.useEffect(() => {
    NativeFancybox.bind("[data-fancybox='gallery']", {});
    return () => {
      NativeFancybox.unbind("[data-fancybox='gallery']");
    };
  }, []);

  return (
    <section
      className="wpo-portfolio-section-s2 section-padding-60 pb-0"
      id="gallery"
    >
      <h2 className="hidden">some</h2>
      <div className="container-fluid">
        <div className="sortable-gallery">
          <div className="gallery-filters"></div>
          <div className="row">
            <div className="col-lg-12">
              <div className="portfolio-grids gallery-container clearfix">
                {[img12, img13, img15, img16, img14, img17].map((img, idx) => (
                  <div className="grid" key={idx}>
                    <div className="img-holder">
                      <a href={img} data-fancybox="gallery">
                        <img src={img} alt="" className="img img-responsive" />
                        <div className="hover-content">
                          <i className="ti-plus"></i>
                        </div>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioGallery;
