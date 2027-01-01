import React from "react";
import videoImage from "../../../assets/images/cta4.jpg"; // adjust the path as needed

const VideoSection = () => {
  return (
    <section className="wpo-video-section-s2 section-padding-60 pt-0">
      <h2 className="hidden">some</h2>
      <div className="container">
        <div className="video-wrap">
          <img src={videoImage} alt="Video CTA" />
          <a
            href="https://www.youtube.com/embed/ZpeFEBMRCyM"
            className="video-btn"
            data-type="iframe"
          >
            <i className="fi flaticon-play"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
