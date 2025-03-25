import Navbar from "./Navbar.jsx";
import "../assets/css/Hero.css";


/**
 *
 */
export default function HeroContent() {
  return (
    <div className="page1">
      <Navbar />
      <div className="content">
        <h1>Reims Explorer</h1>
        <a href="#">Explorer</a>
      </div>
    </div>
  );
}
