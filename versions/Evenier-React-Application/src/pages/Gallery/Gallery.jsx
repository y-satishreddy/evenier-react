import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import WeddingGallery from "../../components/Gallery/Wedding/WeddingGallery";
import WeddingGallery from "../../components/Gallery/Wedding/Gallery";
import Footer from "../../components/Footer/Footer";
const Gallery = () => {
  return (
    <>
      <Navbar></Navbar>
      <WeddingGallery></WeddingGallery>
      <Gallery />
      <Footer></Footer>
    </>
  );
};

export default Gallery;
