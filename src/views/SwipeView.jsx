import SwipeCard from "../components/Swipe/SwipeCard.jsx";
import SwipeCardSkeleton from "../components/Swipe/SwipeCardSkeleton.jsx";
import { useEffect, useState } from "react";
import fetchAllLieux from "../services/api/lieux.js";

/**
 *
 */
export default function SwipeView() {
  const [lieuxData, setLieuxData] = useState([]);

  useEffect(() => {
    fetchAllLieux().then((json) => {
      setLieuxData(json.member);
    });
  }, []);

  if (lieuxData === null) {
    return (
      <div className="flex flex-col items-center">
        <SwipeCardSkeleton />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      {lieuxData.map((lieu) => (
        <article key={lieu.id}>
          <div className="flex flex-col items-center">
            <SwipeCard lieu={lieu} onClick={null} />
          </div>
        </article>
      ))}
    </div>
  );
}

SwipeView.propTypes = {};
