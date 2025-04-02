import PropTypes from "prop-types";
import SwipeCard from "./SwipeCard.jsx";

/**
 *
 * @param root0
 * @param root0.lieu
 * @param root0.onClick
 */
export default function SwipePage({ lieu, onClick }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-md p-4">
        {lieu ? (
          <SwipeCard lieu={lieu} onClick={onClick} />
        ) : (
          <p className="text-center text-lg font-semibold text-gray-700 dark:text-gray-300">
            Aucun lieu à afficher
          </p>
        )}
      </div>
    </div>
  );
}

SwipePage.propTypes = {
  lieu: PropTypes.object,
  onClick: PropTypes.func.isRequired,
};
