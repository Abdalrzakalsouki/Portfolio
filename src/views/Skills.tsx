import "../css/skills.css";
import claudeCode from "../assets/logos/claude-code.svg";
import cursor from "../assets/logos/cursor.svg";
import codex from "../assets/logos/codex.svg";
import useAnimation from "../useAnimation";
import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMobileScreen,
  faDatabase,
  faUniversalAccess,
  faWandMagicSparkles,
  faT,
  faLayerGroup,
  faBolt,
  faVial,
} from "@fortawesome/free-solid-svg-icons";
import { faReact, faNodeJs, faDocker, faFigma, faGitAlt } from "@fortawesome/free-brands-svg-icons";

const groups = [
  {
    icon: faMobileScreen,
    title: "Mobile & web",
    proof: "De Mantelzorg App, Buurtalarm and municipal dashboards",
    main: [
      [faMobileScreen, "React Native"],
      [faReact, "React"],
      [faLayerGroup, "Next.js"],
      [faT, "TypeScript"],
    ] as const,
    skills: ["Expo", "JavaScript", "Redux", "Zustand", "TanStack Query", "Vue", "HTML", "CSS", "SCSS", "Bootstrap", "Material UI", "GSAP"],
  },
  {
    icon: faDatabase,
    title: "Backend & data",
    proof: "Kindnu, Slotly and the Valtes CMS",
    main: [
      [faNodeJs, "Node.js"],
      [faDatabase, "PostgreSQL"],
      [faBolt, "Supabase"],
      [faDocker, "Docker"],
    ] as const,
    skills: ["NestJS", "Express", "REST APIs", "Socket.IO", "Strapi", "MongoDB", "Row-level security", "Drizzle", "C#", "ASP.NET Core"],
  },
  {
    icon: faUniversalAccess,
    title: "Product & quality",
    proof: "Built for older adults, tested before release",
    main: [
      [faFigma, "Figma"],
      [faUniversalAccess, "Accessibility"],
      [faVial, "Testing"],
      [faGitAlt, "Git"],
    ] as const,
    skills: ["UX", "WCAG 2.1", "Screen readers", "Jest", "Playwright", "Maestro", "pgTAP", "PostHog", "CI/CD", "GitHub Actions", "App Store releases", "Google Play releases", "Jira", "Code review"],
  },
  {
    icon: faWandMagicSparkles,
    title: "AI-assisted development",
    proof: "Daily at Valtes and on Kindnu",
    main: [
      [claudeCode, "Claude Code"],
      [cursor, "Cursor"],
      [codex, "OpenAI Codex"],
    ] as const,
    skills: ["Agentic coding", "AI code review", "MCP servers"],
  },
];

function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  useAnimation(sectionRef);
  return (
    <div className="conatiner-sk" id="skills" ref={sectionRef}>
      <h2>Skills</h2>
      <div className="skill-groups">
        {groups.map((group) => (
          <section className="skill-group" key={group.title}>
            <h3>
              <FontAwesomeIcon icon={group.icon} />
              {group.title}
            </h3>
            <p>{group.proof}</p>
            <ul className="skill-main">
              {group.main.map(([icon, name]) => (
                <li key={name}>
                  {typeof icon === "string" ? <img src={icon} alt="" /> : <FontAwesomeIcon icon={icon} />}
                  {name}
                </li>
              ))}
            </ul>
            <ul className="skill-rest">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

export default Skills;
