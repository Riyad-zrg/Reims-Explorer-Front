import "../assets/css/Hero.css";
import ComponentPreview from "../views/ComponentPreview.jsx";
import Navbar from "./Navbar.jsx";
/**
 *
 */
export default function Hero() {
  return (
    <div className="hero">
      <div className="page1">
        <Navbar />
        <div className="content">
          <h1>Reims Explorer</h1>
          <a href="#">Explorer</a>
        </div>
      </div>
      <div className="stats">
        <div className="intro-text">
          <h2>
            <span className="large-text">Explorer Reims</span>
            <br />
            c'est plonger au cœur d'une ville riche en histoire, en saveurs et
            en découvertes inoubliables.
          </h2>
        </div>

        <ComponentPreview />
      </div>
    </div>
  );
}
