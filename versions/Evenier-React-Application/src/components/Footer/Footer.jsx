import React from "react";
import logo from "../../assets/images/logo-new.svg"; // Adjust the path if needed

const Footer = () => {
  return (
    <div className="wpo-site-footer text-center">
      <div className="container">
        <div className="row">
          {/* Logo */}
          <div className="col-12">
            <div className="footer-image">
              <a className="logo img-fluid" href="index-2.html">
                <img
                  src={logo}
                  alt="Evenire"
                  title="Evenire for exceptional events"
                />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          <div className="col-12">
            <div className="footer-link">
              <ul>
                <li>
                  <a href="index-2.html">Home</a>
                </li>
                <li>
                  <a href="about.html">About Us</a>
                </li>
                <li>
                  <a href="weddingEvents.html">Wedding Events</a>
                </li>
                <li>
                  <a href="corporateEvents.html">Corporate Events</a>
                </li>
                <li>
                  <a href="schoolEvents.html">School Events</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Social Media Icons */}
          <div className="col-12">
            <div className="link-widget">
              <ul>
                <li>
                  <a href="#">
                    <i className="ti-instagram"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="ti-youtube"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="ti-facebook"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="col-12">
            <div className="copyright">
              <p>
                © Copyright 2025 | Evenire |{" "}
                <a href="#">Privacy &amp; Policy</a> |{" "}
                <a href="#">Terms &amp; Conditions</a> All right reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
