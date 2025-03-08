import AnimatedNumberCard from "../components/AnimatedNumberCard.jsx";

/**
 * View for component preview
 * @returns {JSX.Element} ComponentPreview
 */
function ComponentPreview() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <AnimatedNumberCard
        number={45}
        text="Utilisateurs actifs"
        color="amber"
      />
    </div>
  );
}

export default ComponentPreview;
