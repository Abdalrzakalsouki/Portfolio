import "../css/projects.css";
import ShowCase from "../components/ShowCase";
import { mainProjects } from "../json/projects.json";
import { useRef } from "react";
import useAnimation from "../useAnimation";

const images = import.meta.glob("../assets/projects/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;

function Projects() {
  const divRef = useRef<HTMLDivElement>(null);
  useAnimation(divRef);
  return (
    <div className="container-pr" id="projects" ref={divRef}>
      <h2>Projects</h2>
      <div className="projects">
        {mainProjects.map(({ image, ...project }) => (
          <ShowCase key={project.title} imgSrc={images[`../assets/projects/${image}.webp`]} {...project} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
