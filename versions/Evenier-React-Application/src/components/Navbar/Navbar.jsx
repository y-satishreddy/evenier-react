import React from "react";
import logo from "../../assets/images/logo-new.svg";
import Imports from "../Imports/Imports";

const Navbar = () => {
  return (
    <>
      <Imports />
      <div className="page-wrapper">
        <header id="header">
          <div
            className="wpo-site-header wpo-header-style-1"
            id="sticky-header"
          >
            <nav className="navigation navbar navbar-expand-lg navbar-light">
              <div className="container-fluid">
                <div className="row align-items-center">
                  <div className="col-md-3 col-3 d-lg-none d-block">
                    <div className="mobail-menu">
                      <button type="button" className="navbar-toggler open-btn">
                        <span className="sr-only">Toggle navigation</span>
                        <span className="icon-bar first-angle"></span>
                        <span className="icon-bar middle-angle"></span>
                        <span className="icon-bar last-angle"></span>
                      </button>
                    </div>
                  </div>

                  <div className="col-lg-2 col-md-6 col-6 d-lg-block d-none">
                    <div className="social-info">
                      <ul>
                        <li>
                          <a href="#">
                            <i className="fi flaticon-facebook-app-symbol"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fi flaticon-youtube"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fi flaticon-instagram-1"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="col-md-6 col-6 d-lg-none dl-block">
                    <div className="navbar-header">
                      <a className="navbar-brand" href="index-2.html">
                        <img src={logo} alt="Logo" />
                      </a>
                    </div>
                  </div>

                  <div className="col-lg-8 col-md-1 col-1">
                    <div
                      id="navbar"
                      className="collapse navbar-collapse navigation-holder"
                    >
                      <button className="menu-close">
                        <i className="ti-close"></i>
                      </button>
                      <ul className="nav navbar-nav mb-2 mb-lg-0">
                        <li className="menu-item-has-children">
                          <a href="index-2.html">Home</a>
                        </li>
                        <li className="menu-item-has-children">
                          <a href="about.html">About Us</a>
                        </li>
                        <li className="menu-item-has-children">
                          <a href="#">Events</a>
                          <ul className="sub-menu">
                            <li>
                              <a href="weddingEvents.html">Wedding</a>
                            </li>
                            <li>
                              <a href="corporateEvents.html">
                                Corporate Events
                              </a>
                            </li>
                            <li>
                              <a href="schoolEvents.html">School Events</a>
                            </li>
                          </ul>
                        </li>
                        <li className="menu-item-has-children">
                          <a href="#">Gallery</a>
                          <ul className="sub-menu">
                            <li>
                              <a href="headingOne.html">Heading 1</a>
                            </li>
                            <li>
                              <a href="headingTwo.html">Heading 2</a>
                            </li>
                            <li>
                              <a href="headingThree.html">Heading 3</a>
                            </li>
                          </ul>
                        </li>
                        <li>
                          <a href="contact.html">Contact</a>
                        </li>
                        <li>
                          <a href="contact.html">Enquiry Now</a>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="col-lg-2 col-md-2 col-2">
                    <div className="header-right">
                      <div className="mini-cart">
                        <a
                          href="index-2.html"
                          className="cart-toggle-btn"
                          style={{
                            border: "none",
                            background: "none",
                            padding: 0,
                          }}
                        >
                          <i className="ti-home"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </header>
      </div>
    </>
  );
};

export default Navbar;
