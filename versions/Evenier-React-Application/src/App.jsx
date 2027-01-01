import { useState } from "react";
import "./App.css";
import WeddingEventBanner from "./components/Events/Wedding-Events/WeddingEventBanner";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import WeddingServices from "./components/Events/Services/WeddingServices";
import WeddingVideo from "./components/Events/Video/WeddingVideo";
import WeddingGallery from "./components/Gallery/Wedding/WeddingGallery";
import Gallery from "./components/Gallery/Wedding/Gallery";
import Enquiry from "./components/Enquiry/Enquiry";
function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Navbar></Navbar>
      <Enquiry />
      <Footer></Footer>
    </>
  );
}

export default App;
