import Navbar from "./Navbar.jsx";
import "../assets/css/Hero.css";

/**
 * HeroContent Component
 *
 * Displays the first section of a page, including a navigation bar and a main title.
 * @returns {JSX.Element} A section containing a navigation bar, a heading, and an exploration button.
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
