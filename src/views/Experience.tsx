import { experience } from "../json/experience.json";
import { useRef } from "react";
import useAnimation from "../useAnimation";
import "../css/experience.css";

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  useAnimation(sectionRef);
  return (
    <div className="experience-co" id="experience" ref={sectionRef}>
      <h2>Experience</h2>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company}>
            <p className="timeline-date">{job.date}</p>
            <h3>
              {job.title} · <span>{job.company}</span>
            </h3>
            <p className="timeline-place">{job.place}</p>
            <ul>
              {job.points.map((point) => (
                <li key={point.text}>
                  {point.heading && <strong>{point.heading}. </strong>}
                  {point.text}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
};
export default Experience;
