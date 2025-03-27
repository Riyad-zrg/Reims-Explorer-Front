import HeroContent from "../components/HeroContent.jsx";
import HeroStats from "../components/HeroStats.jsx";

/**
 * HeroView Component
 *
 * Displays the hero section of the page, including the HeroContent and HeroStats components.
 * @returns {JSX.Element} A section containing the hero content and stats sections.
 */
export default function HeroView() {
  return (
    <div className="hero">
      <HeroContent />
      <HeroStats />
    </div>
  );
}
