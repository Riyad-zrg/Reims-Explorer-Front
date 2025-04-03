import RedirectComponent from "../components/RedirectComponent.jsx";

/**
 * View for component preview
 * @returns {JSX.Element} ComponentPreview
 */
function ComponentPreview() {
  return (
    <div className="flex justify-center items-center min-h-screen gap-7">
      <RedirectComponent text="Compte créé avec succès" />
    </div>
  );
}

export default ComponentPreview;
