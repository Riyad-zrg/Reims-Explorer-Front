import SwipeCard from "../components/Swipe/SwipeCard.jsx";
import SwipeCardSkeleton from "../components/Swipe/SwipeCardSkeleton.jsx";
import { useEffect, useState } from "react";
import fetchAllLieux from "../services/api/lieux.js";

/**
 *
 */
export default function SwipeView() {
  const [lieuxData, setLieuxData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liked, setLiked] = useState([]);
  const [disliked, setDisliked] = useState([]);

  useEffect(() => {
    fetchAllLieux().then((json) => {
      setLieuxData(json.member);
    });
  }, []);

  /**
   *
   * @param lieuId
   * @param action
   */
  function handleSwipe(lieuId, action) {
    const lieu = lieuxData.find((l) => l["@id"] === lieuId);
    if (!lieu) return;

    if (action === "like") {
      setLiked([...liked, lieu]);
    } else if (action === "dislike") {
      setDisliked([...disliked, lieu]);
    }

    setCurrentIndex((prevIndex) => prevIndex + 1);
  }

  if (lieuxData === null) {
    return (
      <div className="flex flex-col items-center">
        <SwipeCardSkeleton />
      </div>
    );
  }

  if (currentIndex >= lieuxData.length) {
    return (
      <div className="text-center">
        <p>Fin des lieux à swiper !</p>
        <h2>Likes ({liked.length})</h2>
        <ul>
          {liked.map((lieu) => (
            <li key={lieu["@id"]}>{lieu.nom}</li>
          ))}
        </ul>
        <h2>Dislikes ({disliked.length})</h2>
        <ul>
          {disliked.map((lieu) => (
            <li key={lieu["@id"]}>{lieu.nom}</li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <SwipeCard lieu={lieuxData[currentIndex]} onClick={handleSwipe} />
    </div>
  );
}

SwipeView.propTypes = {};
