import { useContext, useEffect } from "react";
import { ExplorationContext } from "../contexts/ExplorationContext.jsx";
import { useLocation } from "wouter";

/**
 * Swipe Component
 * @returns {JSX.Element} Swipe
 */
export default function Swipe() {
  const { explorationId } = useContext(ExplorationContext);
  const [, navigate] = useLocation();

  // TODO: Ne pas oublier de vidéo le contexte explorationId après avoir été utilisé

  useEffect(() => {
    if (!explorationId) {
      navigate("/exploration/create");
    }
  }, [explorationId, navigate]);

  console.log("Exploration ID:", explorationId);

  return (
    <div>
      <h1>Swipe Page</h1>
      {/* Affichez ou utilisez explorationId comme nécessaire */}
    </div>
  );
}
