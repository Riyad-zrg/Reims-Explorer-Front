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
    <div className="relative flex flex-col my-6 bg-white dark:bg-gray-800 shadow-sm border border-slate-200 dark:border-gray-700 rounded-lg w-96 h-144">
      <div className="p-4">
        <h6 className="mb-2 text-slate-800 dark:text-slate-200 text-xl font-bold">
          {lieu.nom}
        </h6>
        <div className="flex justify-between mb-2">
          <div className="flex flex-row gap-2 items-center">
            <span className="text-slate-600 dark:text-slate-300 font-bold">
              Prix:
            </span>
            <span className="text-slate-600 dark:text-slate-300">
              {lieu.tarifAdulte} €
            </span>
          </div>
          <div className="flex flex-row gap-2 items-center">
            <span className="text-slate-600 dark:text-slate-300 font-bold">
              Notes:
            </span>
            <span className="text-slate-600 dark:text-slate-300">
              <SwipeRating rate={lieu.note} />
            </span>
          </div>
        </div>
        <div className="flex flex-row gap-2">
          <span className="text-slate-600 dark:text-slate-300 font-bold">
            Adresse:
          </span>
          <span className="text-slate-600 dark:text-slate-300">
            {lieu.adresse}
          </span>
        </div>
      </div>
      <div className="relative h-56 m-2.5 overflow-hidden text-white rounded-md">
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
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white w-10 h-10 flex items-center justify-center rounded-full"
          onClick={toggleView}
        >
          <FontAwesomeIcon icon={faArrowLeft} size="lg" />
        </button>
        <button
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white w-10 h-10 flex items-center justify-center rounded-full"
          onClick={toggleView}
        >
          <FontAwesomeIcon icon={faArrowRight} size="lg" />
        </button>
      </div>
      <div className="p-4">
        <p className="text-slate-600 dark:text-slate-200 leading-normal font-normal">
          {lieu.description}
        </p>
      </div>
      <div className="px-4 pb-4 pt-0 mt-2 flex justify-around">
        <button
          className="rounded-full bg-red-600 dark:bg-red-500 w-16 h-16 flex items-center justify-center border border-transparent text-center text-3xl text-white transition-all shadow-md hover:shadow-lg focus:shadow-none active:bg-red-400 hover:bg-red-400 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          type="button"
          onClick={() => onClick(lieu["@id"], "dislike")}
        >
          <FontAwesomeIcon icon={faXmark} className="dark:text-gray-800" />
        </button>
        <button
          className="rounded-full bg-green-600 dark:bg-green-500 w-16 h-16 flex items-center justify-center border border-transparent text-center text-2xl text-white transition-all shadow-md hover:shadow-lg focus:shadow-none active:bg-green-500 hover:bg-green-500 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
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
