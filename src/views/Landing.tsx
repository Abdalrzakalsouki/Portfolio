import "../css/landing.css";
import mantelzorg from "../assets/hero-mantelzorg.webp";
import kindnu from "../assets/hero-kindnu.webp";
import buurtalarm from "../assets/hero-buurtalarm.webp";

const facts = [
  ["7,400+", "active users of De Mantelzorg App"],
  ["2024", "healthcare innovation audience award, won by Valtes"],
  ["2 apps", "live on the App Store and Google Play"],
];

function Landing() {
  return (
    <div className="hero">
      <div className="hero-text">
        <p className="hero-hello">Hi, I am</p>
        <h1>Abdulrazzak Alsssouki</h1>
        <h2>Product Software Engineer</h2>
        <p className="hero-line">I build mobile and web products from concept to production.</p>
        <ul className="hero-facts">
          {facts.map(([value, label]) => (
            <li key={value}>
              <strong>{value}</strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
        <div className="hero-actions">
          <a className="primary" href="#projects">See my work</a>
          <a href="#contact">Contact me</a>
        </div>
      </div>
      <div className="hero-screens">
        <img src={buurtalarm} alt="Buurtalarm app screen" />
        <img src={mantelzorg} alt="De Mantelzorg App screen" />
        <img src={kindnu} alt="Kindnu app screen" />
      </div>
    </div>
  );
}

export default Landing;
