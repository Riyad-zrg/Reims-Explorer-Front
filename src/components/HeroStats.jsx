import "../assets/css/Hero.css";
import StatsCards from "./StatsCards.jsx";

/**
 * HeroStats Component
 *
 * Displays an introduction section about Reims along with statistical cards.
 * @returns {JSX.Element} A section containing an introductory text and statistical cards.
 */
export default function HeroStats() {
  return (
    <div className="stats">
      <div className="intro-text">
        <h2>
          <span className="large-text">Découvrir Reims</span>
          <br />
          C'est plonger au cœur d'une ville riche en histoire, en saveurs et en
          découvertes inoubliables.
        </h2>
      </div>
      <StatsCards />
    </div>
  );
}
