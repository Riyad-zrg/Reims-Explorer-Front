import { useEffect, useState, useContext } from "react";
import fetchAllLieux from "../services/api/lieux.js";
import SwipePage from "../components/Swipe/SwipePage.jsx";
import { ExplorationContext } from "../contexts/ExplorationContext.jsx";
import { patchExploration } from "../services/api/explorations.js";
import Loading from "../components/Loading.jsx";
import SwipeComplete from "../components/Swipe/SwipeComplete.jsx";

/**
 * SwipeView Component
 * @returns {JSX.Element} SwipeView
 */
export default function SwipeView() {
  const [lieuxData, setLieuxData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { explorationId, lieux, setLieux } = useContext(ExplorationContext);

  useEffect(() => {
    setLieux([]);
    fetchAllLieux().then((json) => {
      setLieuxData(json.member);
    });
  }, []);

  /**
   * Handle swipe action
   * @param {string} lieuId The ID of the lieu
   * @param {string} action The action performed (like or dislike)
   */
  function handleSwipe(lieuId, action) {
    const lieu = lieuxData.find((l) => l["@id"] === lieuId);
    if (!lieu) return;

    if (action === "like") {
      const updatedLieux = [...lieux, lieu];
      setLieux(updatedLieux);
      console.log("Lieux ajoutés:", updatedLieux);

      if (explorationId) {
        console.log("Exploration ID utilisé :", explorationId);

        // Transformation des lieux en enseignes (prenant uniquement le premier élément)
        const enseigneUrls = updatedLieux.flatMap((l) => {
          return l.enseigne ? [l.enseigne[0]] : []; // Prend seulement la première enseigne
        });

        console.log("Première Enseigne URL :", enseigneUrls);

        patchExploration(explorationId, {
          enseigne: enseigneUrls,
        })
          .then(() => {
            console.log("Exploration mise à jour avec succès");

            setCurrentIndex((prevIndex) => prevIndex + 1);
          })
          .catch((error) =>
            console.error("Erreur lors de la mise à jour :", error),
          );
      }
    } else if (action === "dislike") {
      setCurrentIndex((prevIndex) => prevIndex + 1);
      console.log("Lieu rejeté :", lieu["@id"]);
    }
  }

  if (!lieuxData.length) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loading />
      </div>
    );
  }

  const isLastLieu = currentIndex >= lieuxData.length;
  const uniqueLieux = Array.from(new Set(lieux.map((a) => a["@id"]))).map(
    (id) => {
      return lieux.find((a) => a["@id"] === id);
    },
  );
  console.log(uniqueLieux);
  return (
    <>
      {isLastLieu ? (
        <SwipeComplete explorationId={explorationId} likedLieux={uniqueLieux} />
      ) : (
        <SwipePage lieu={lieuxData[currentIndex]} onClick={handleSwipe} />
      )}
    </>
  );
}
