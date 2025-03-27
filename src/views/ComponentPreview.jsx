import AnimatedNumberCard from "../components/AnimatedNumberCard.jsx";
import { ThemeToggle } from "../components/ThemeToggle.jsx";

/**
 * View for component preview
 * @returns {JSX.Element} ComponentPreview
 */
function ComponentPreview() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <ThemeToggle />
      <AnimatedNumberCard
        number={45}
        text="Utilisateurs actifs"
        color="amber"
      />
    </div>
  );
}

export default ComponentPreview;
