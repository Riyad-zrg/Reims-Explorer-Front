import HeroContent from "../components/home-page/HeroContent.jsx";
import HeroStats from "../components/home-page/HeroStats.jsx";

/**
 * HeroView Component
 *
 * Displays the hero section of the page, including the HeroContent and HeroStats components.
 * @returns {JSX.Element} A section containing the hero content and stats sections.
 */
export default function HeroView() {
  return (
    <div className="flex flex-col">
      <HeroContent />
      <HeroStats />
    </div>
  );
}
