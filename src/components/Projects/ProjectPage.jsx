import React from "react";
import Project from "./Project";
import fst from "../../assets/13.png";
import scnd from "../../assets/14.png";
import thrd from "../../assets/15.png";
import fourth from "../../assets/16.png";

const ProjectPage = () => {
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-2xl font-semibold">Recent Projects</p>
        <p className="w-[40%] hidden md:block text-[14px]">
          Step into the world of our most recent projects, a showcase of our
          unwavering commitment to progressive design.
        </p>
      </div>
      <div className="project mt-5 md:flex gap-10 ">
        <div className="left flex flex-col gap-4 ">
          <Project
            imgText="2D Animation"
            h2="The LighthouseX"
            p="Adding a new dimension to projects through thoughtfully designed 2D
          animations."
            img={fst}
          />
          <Project
            imgText="Motion Graphics"
            h2="Navigating Possibilities"
            p="Motion graphics breathe life into the project, blending direction and creativity."
            img={scnd}
          />
        </div>
        <div className="right flex flex-col gap-4 lg:mt-20 mt-4">
          <Project
            imgText="2D Animation"
            h2="The LighthouseX"
            p="Adding a new dimension to projects through thoughtfully designed 2D
          animations."
            img={thrd}
          />
          <Project
            imgText="Motion Graphics"
            h2="Navigating Possibilities"
            p="Motion graphics breathe life into the project, blending direction and creativity."
            img={fourth}
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
