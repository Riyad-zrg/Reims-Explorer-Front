import ComponentPreview from "../views/ComponentPreview.jsx";
import "../assets/css/Hero.css";


/**
 *
 */
export default function HeroStats() {
  return (
    <div className="stats">
      <div className="intro-text">
        <h2>
          <span className="large-text">Explorer Reims</span>
          <br />
          c'est plonger au cœur d'une ville riche en histoire, en saveurs et en
          découvertes inoubliables.
        </h2>
      </div>
      <ComponentPreview />
    </div>
  );
}
