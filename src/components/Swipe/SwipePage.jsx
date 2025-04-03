import PropTypes from "prop-types";
import SwipeCard from "./SwipeCard.jsx";
import Navbar from "../home-page/Navbar.jsx";

/**
 * Affiche la page de swipe avec une carte de lieu.
 * @param {Object} props Les propriétés du composant.
 * @param {Object} props.lieu Les informations du lieu.
 * @param {Function} props.onClick La fonction de gestion des clics.
 * @returns {JSX.Element} Le composant SwipePage.
 */
export default function SwipePage({ lieu, onClick }) {
  return (
    <div className="h-full w-full">
      <Navbar />
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-800 dark:to-gray-900">
        <div className="flex flex-col items-center justify-center w-full max-w-2xl p-4 mt-[80px] md:mt-[80px] lg:mt-[60px] xl:mt-[80px]">
          {lieu ? (
            <SwipeCard lieu={lieu} onClick={onClick} />
          ) : (
            <p className="text-center text-lg font-semibold text-gray-700 dark:text-gray-300">
              Aucun lieu à afficher
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

SwipePage.propTypes = {
  lieu: PropTypes.object,
  onClick: PropTypes.func.isRequired,
};
