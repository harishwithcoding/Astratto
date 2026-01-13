import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Section1 from "./components/Section1/Section1";
import Services from "./components/Section2/Services";
import ProjectPage from "./components/Projects/ProjectPage";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div className=" max-w-[1200px]  m-auto p-2">
      <div className="navbar overflow-hidden">
        <Navbar />
      </div>
      <div className="section1 pb-30  ">
        <Section1 />
      </div>
      <div className="section2 lg:border-2 lg:border-gray-200 lg:p-10 rounded-3xl">
        <Services />
      </div>

      <div className="product pt-10">
        <ProjectPage />
      </div>
      <div className="footer mt-10">
        <Footer />
      </div>
    </div>
  );
};

export default App;
