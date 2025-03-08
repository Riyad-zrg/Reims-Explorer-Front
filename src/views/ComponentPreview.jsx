import ProfileCard from "../components/ProfileCard.jsx";

/**
 * View for component preview
 * @returns {JSX.Element} ComponentPreview
 */
function ComponentPreview() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <ProfileCard number={45} text="Utilisateurs actifs" color="amber" />
    </div>
  );
}

export default ComponentPreview;
