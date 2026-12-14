import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../css/footer.css";
const Footer = () => {
  return (
    <footer>
      <a className="to-top" href="#top" aria-label="Back to top">
        <FontAwesomeIcon icon={faArrowUp} />
      </a>
      Made by ♥ | Abdulrazzak Alsssouki 2026
    </footer>
  );
};

export default Footer;
