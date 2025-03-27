import { useEffect, useState } from "react";
import { getExplorationDetails } from "../services/api/explorations.js";
import ExplorationItem from "../components/exploration/ExplorationItem.jsx";

/**
 * View for component preview
 * @returns {JSX.Element} ComponentPreview
 */
function ComponentPreview() {
  const [exploration, setExploration] = useState({});

  useEffect(() => {
    getExplorationDetails(1).then(setExploration);
    console.log(exploration);
  }, [exploration, setExploration]);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <ExplorationItem exploration={exploration} index={1} />
    </div>
  );
}

export default ComponentPreview;
