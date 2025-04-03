import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faXmark,
  faArrowLeft,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import PropTypes from "prop-types";
import SwipeMap from "./SwipeMap.jsx";
import SwipeRating from "./SwipeRating.jsx";

/**
 * SwipeCard component
 * @param {Object} props props component's customisable properties
 * @param {lieu} props.lieu Lieu object
 * @param {Function} props.onClick Function to handle click events
 * @returns {JSX.Element} SwipeCard
 */
export default function SwipeCard({ lieu, onClick }) {
  const [showMap, setShowMap] = useState(false);

  /**
   * Toggle between map and image view
   * @returns {void}
   */
  function toggleView() {
    setShowMap(!showMap);
  }

  return (
    <div className="relative flex flex-col my-6 bg-white dark:bg-gray-800 shadow-lg border border-slate-200 dark:border-gray-700 rounded-lg w-full max-w-2xl">
      <div className="p-6">
        <h2 className="mb-4 text-slate-800 dark:text-slate-200 text-2xl font-bold">
          {lieu.nom}
        </h2>
        <div className="flex justify-between mb-4">
          <div className="flex flex-row gap-2 items-center">
            <span className="text-slate-600 dark:text-slate-300 font-bold text-lg">
              Prix:
            </span>
            <span className="text-slate-600 dark:text-slate-300 text-lg">
              {lieu.tarifAdulte} €
            </span>
          </div>
          <div className="flex flex-row gap-2 items-center">
            <span className="text-slate-600 dark:text-slate-300 font-bold text-lg">
              Notes:
            </span>
            <span className="text-slate-600 dark:text-slate-300 text-lg">
              <SwipeRating rate={lieu.note} />
            </span>
          </div>
        </div>
        <div className="flex flex-row gap-2 mb-4">
          <span className="text-slate-600 dark:text-slate-300 font-bold text-lg">
            Adresse:
          </span>
          <span className="text-slate-600 dark:text-slate-300 text-lg">
            {lieu.adresse}
          </span>
        </div>
      </div>
      <div className="relative h-80 m-4 overflow-hidden text-white rounded-md">
        {showMap ? (
          <SwipeMap latitude={lieu.latitude} longitude={lieu.longitude} />
        ) : (
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Sub%C3%A9_Fountain%2C_Reims%2C_France.jpg/1280px-Sub%C3%A9_Fountain%2C_Reims%2C_France.jpg"
            alt="card-image"
            className="h-full w-full object-cover"
          />
        )}
        <button
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white w-12 h-12 flex items-center justify-center rounded-full"
          onClick={toggleView}
        >
          <FontAwesomeIcon icon={faArrowLeft} size="lg" />
        </button>
        <button
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white w-12 h-12 flex items-center justify-center rounded-full"
          onClick={toggleView}
        >
          <FontAwesomeIcon icon={faArrowRight} size="lg" />
        </button>
      </div>
      <div className="p-6 flex-grow">
        <p className="text-slate-600 dark:text-slate-200 leading-relaxed font-normal text-lg">
          {lieu.description}
        </p>
      </div>
      <div className="px-6 pb-6 pt-0 mt-4 flex justify-around">
        <button
          className="rounded-full bg-red-600 dark:bg-red-500 w-20 h-20 flex items-center justify-center border border-transparent text-center text-4xl text-white transition-all shadow-md hover:shadow-lg focus:shadow-none active:bg-red-400 hover:bg-red-400 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          type="button"
          onClick={() => onClick(lieu["@id"], "dislike")}
        >
          <FontAwesomeIcon icon={faXmark} className="dark:text-gray-800" />
        </button>
        <button
          className="rounded-full bg-green-600 dark:bg-green-500 w-20 h-20 flex items-center justify-center border border-transparent text-center text-4xl text-white transition-all shadow-md hover:shadow-lg focus:shadow-none active:bg-green-500 hover:bg-green-500 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          type="button"
          onClick={() => onClick(lieu["@id"], "like")}
        >
          <FontAwesomeIcon icon={faHeart} className="dark:text-gray-800" />
        </button>
      </div>
    </div>
  );
}

SwipeCard.propTypes = {
  lieu: PropTypes.shape({
    "@id": PropTypes.string.isRequired,
    nom: PropTypes.string.isRequired,
    note: PropTypes.number.isRequired,
    tarifAdulte: PropTypes.number.isRequired,
    adresse: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    latitude: PropTypes.number.isRequired,
    longitude: PropTypes.number.isRequired,
  }),
  onClick: PropTypes.func.isRequired,
};
