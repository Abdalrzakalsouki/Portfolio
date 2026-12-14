import "../css/projects.css";
import ShowCase from "../components/ShowCase";
import { mainProjects } from "../json/projects.json";
import { useRef } from "react";
import useAnimation from "../useAnimation";
import { v4 as uuidv4 } from "uuid";
import image1 from "../assets/UTrack.webp";
import image2 from "../assets/Speak.webp";

function Projects() {
  // same order as mainProjects in projects.json
  const images = [undefined, undefined, undefined, undefined, image1, image2];
  const divRef = useRef<HTMLDivElement>(null);
  useAnimation(divRef);
  return (
    <div className="container-pr" id="projects" ref={divRef}>
      <h2>Projects</h2>
      <div className="projects">
        {mainProjects.map((project, index: number) => {
          return (
            <ShowCase
              key={uuidv4()}
              ImgSrc={images[index]}
              title={project.title}
              descriptipon={project.description}
              tools={project.tools}
              url={project.url}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Projects;
