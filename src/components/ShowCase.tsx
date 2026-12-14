import "../css/showCase.css";

interface ShowCaseData {
  imgSrc: string;
  title: string;
  description: string;
  tools: string;
  links: { label: string; url: string }[];
}

function ShowCase({ imgSrc, title, description, tools, links }: ShowCaseData) {
  return (
    <article className="project-card">
      <img src={imgSrc} alt={`${title} preview`} width={800} height={500} loading="lazy" />
      <div className="project-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="project-tools">
          {tools.split(", ").map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <div className="project-links">
          {links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer" aria-label={`${title}: ${link.label}`}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ShowCase;
