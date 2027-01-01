import React, { useEffect } from "react";
import slide1 from "../../assets/images/slider/slide-1.jpg";
import slide2 from "../../assets/images/slider/slide-2.jpg";
import slide3 from "../../assets/images/slider/slide-3.jpg";
import slide4 from "../../assets/images/slider/slide-4.jpg";
import Imports from "../Imports/Imports";

const Banner = () => {
  useEffect(() => {
    // Swiper initialization
    if (window.Swiper && window.jQuery) {
      if (
        window.bannerSwiper &&
        typeof window.bannerSwiper.destroy === "function"
      ) {
        window.bannerSwiper.destroy(true, true);
      }
      window.bannerSwiper = new window.Swiper(".swiper-container", {
        loop: true,
        speed: 1000,
        parallax: true,
        autoplay: {
          delay: 6500,
          disableOnInteraction: false,
        },
        watchSlidesProgress: true,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
          renderBullet: function (index, className) {
            return '<span class="' + className + '">' + (index + 1) + "</span>";
          },
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
      });
    }
    // WOW.js initialization for text animation
    if (window.WOW) {
      new window.WOW().init();
    }
  }, []);

  return (
    <section className="wpo-hero-slider wpo-hero-style-2">
      <Imports />
      <div className="wedding-announcement">
        <div className="couple-text">
          <h2 className="wow slideInUp" data-wow-duration="1s">
            Planning Your Everlasting Memories
          </h2>
          <p className="wow slideInUp" data-wow-duration="1.8s">
            Let’s Make Your Day Memorable. Your Successful Wedding is Our Job.
          </p>
        </div>
      </div>

      <div className="swiper-container">
        <div className="swiper-wrapper">
          <div className="swiper-slide">
            <div
              className="slide-inner slide-bg-image"
              style={{ backgroundImage: `url(${slide1})` }}
            ></div>
          </div>

          <div className="swiper-slide">
            <div
              className="slide-inner slide-bg-image"
              style={{ backgroundImage: `url(${slide2})` }}
            ></div>
          </div>

          <div className="swiper-slide">
            <div
              className="slide-inner slide-bg-image"
              style={{ backgroundImage: `url(${slide3})` }}
            ></div>
          </div>

          <div className="swiper-slide">
            <div
              className="slide-inner slide-bg-image"
              style={{ backgroundImage: `url(${slide4})` }}
            ></div>
          </div>
        </div>

        {/* swipper controls */}
        <div className="swiper-pagination"></div>
      </div>
    </section>
  );
};

export default Banner;
